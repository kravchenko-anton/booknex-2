import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { crc32, deflateRawSync } from 'node:zlib'
import { JSDOM } from 'jsdom'
import ts from 'typescript'
import type * as VitestNamespace from 'vitest'
import { extractEpubMetadata } from './extract-epub-metadata.js'

const vitestGlobals = globalThis as unknown as {
	describe?: typeof VitestNamespace.describe
	expect?: typeof VitestNamespace.expect
	it?: typeof VitestNamespace.it
}
const { describe, expect, it } = vitestGlobals.describe
	? {
			describe: vitestGlobals.describe,
			expect: vitestGlobals.expect!,
			it: vitestGlobals.it!
		}
	: await import('vitest')

function loadParseEpubToReaderHtml() {
	const filePath = resolve(
		import.meta.dirname,
		'../../../../mobile/src/screens/reader/functions/epub-to-html.ts'
	)
	const source = readFileSync(filePath, 'utf8')
	const transpiled = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2022
		}
	})
	const exports: Record<string, unknown> = {}
	const customRequire = (id: string) => {
		throw new Error(`Unexpected require in epub-to-html.ts: ${id}`)
	}
	const runner = new Function('exports', 'require', transpiled.outputText)
	runner(exports, customRequire)
	return exports.parseEpubToReaderHtml as (
		epubBytes: Uint8Array,
		options?: { title?: string; pictureUrl?: string }
	) => {
		file: string
		chapters: Array<{
			title: string
			children: Array<{ name: string; link: string }>
		}>
	}
}

const parseEpubToReaderHtml = loadParseEpubToReaderHtml()

const TINY_PNG = Buffer.from(
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	'base64'
)

interface ZipInputEntry {
	name: string
	data: Buffer
	deflate?: boolean
}

function buildZipBuffer(entries: ZipInputEntry[]): Buffer {
	const localChunks: Buffer[] = []
	const centralChunks: Buffer[] = []
	let offset = 0

	for (const entry of entries) {
		const nameBytes = Buffer.from(entry.name, 'utf8')
		const useDeflate = entry.deflate !== false
		const method = useDeflate ? 8 : 0
		const payload = useDeflate ? deflateRawSync(entry.data) : entry.data
		const crc = crc32(entry.data) >>> 0

		const localHeader = Buffer.alloc(30 + nameBytes.length)
		localHeader.writeUInt32LE(0x04034b50, 0)
		localHeader.writeUInt16LE(20, 4)
		localHeader.writeUInt16LE(0x0800, 6)
		localHeader.writeUInt16LE(method, 8)
		localHeader.writeUInt16LE(0, 10)
		localHeader.writeUInt16LE(0, 12)
		localHeader.writeUInt32LE(crc, 14)
		localHeader.writeUInt32LE(payload.length, 18)
		localHeader.writeUInt32LE(entry.data.length, 22)
		localHeader.writeUInt16LE(nameBytes.length, 26)
		localHeader.writeUInt16LE(0, 28)
		nameBytes.copy(localHeader, 30)

		const centralHeader = Buffer.alloc(46 + nameBytes.length)
		centralHeader.writeUInt32LE(0x02014b50, 0)
		centralHeader.writeUInt16LE(20, 4)
		centralHeader.writeUInt16LE(20, 6)
		centralHeader.writeUInt16LE(0x0800, 8)
		centralHeader.writeUInt16LE(method, 10)
		centralHeader.writeUInt16LE(0, 12)
		centralHeader.writeUInt16LE(0, 14)
		centralHeader.writeUInt32LE(crc, 16)
		centralHeader.writeUInt32LE(payload.length, 20)
		centralHeader.writeUInt32LE(entry.data.length, 24)
		centralHeader.writeUInt16LE(nameBytes.length, 28)
		centralHeader.writeUInt16LE(0, 30)
		centralHeader.writeUInt16LE(0, 32)
		centralHeader.writeUInt16LE(0, 34)
		centralHeader.writeUInt16LE(0, 36)
		centralHeader.writeUInt32LE(0, 38)
		centralHeader.writeUInt32LE(offset, 42)
		nameBytes.copy(centralHeader, 46)

		localChunks.push(localHeader, payload)
		centralChunks.push(centralHeader)
		offset += localHeader.length + payload.length
	}

	const centralDir = Buffer.concat(centralChunks)
	const eocd = Buffer.alloc(22)
	eocd.writeUInt32LE(0x06054b50, 0)
	eocd.writeUInt16LE(0, 4)
	eocd.writeUInt16LE(0, 6)
	eocd.writeUInt16LE(entries.length, 8)
	eocd.writeUInt16LE(entries.length, 10)
	eocd.writeUInt32LE(centralDir.length, 12)
	eocd.writeUInt32LE(offset, 16)
	eocd.writeUInt16LE(0, 20)

	return Buffer.concat([...localChunks, centralDir, eocd])
}

function buildSampleEpub(): Buffer {
	return buildZipBuffer([
		{
			name: 'mimetype',
			data: Buffer.from('application/epub+zip', 'utf8'),
			deflate: false
		},
		{
			name: 'META-INF/container.xml',
			data: Buffer.from(
				`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/content.opf',
			data: Buffer.from(
				`<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>Test EPUB Book</dc:title>
    <dc:creator>Jane Author</dc:creator>
    <dc:description>&lt;p&gt;A concise test book description.&lt;/p&gt;</dc:description>
    <meta name="cover" content="cover-image"/>
  </metadata>
  <manifest>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
    <item id="cover-image" href="images/cover.png" media-type="image/png" properties="cover-image"/>
    <item id="inline-image" href="images/diagram.png" media-type="image/png"/>
    <item id="ch1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/>
    <item id="ch2" href="text/ch2.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine toc="ncx">
    <itemref idref="ch1"/>
    <itemref idref="ch2"/>
  </spine>
</package>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/toc.ncx',
			data: Buffer.from(
				`<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <navMap>
    <navPoint id="nav1" playOrder="1">
      <navLabel><text>Opening Scene</text></navLabel>
      <content src="text/ch1.xhtml"/>
    </navPoint>
    <navPoint id="nav2" playOrder="2">
      <navLabel><text>Final Scene</text></navLabel>
      <content src="text/ch2.xhtml"/>
    </navPoint>
  </navMap>
</ncx>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/text/ch1.xhtml',
			data: Buffer.from(
				`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <head><title>Opening Scene</title></head>
  <body>
    <a id="start-anchor"/>
    <p>Hello reader, welcome to <a href="ch2.xhtml#ending">chapter two</a>.</p>
    <img src="../images/diagram.png" alt="Diagram"/>
    <script>alert('xss')</script>
  </body>
</html>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/text/ch2.xhtml',
			data: Buffer.from(
				`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <head><title>Final Scene</title></head>
  <body>
    <p id="ending">The journey concludes cleanly.</p>
  </body>
</html>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/images/cover.png',
			data: TINY_PNG
		},
		{
			name: 'OEBPS/images/diagram.png',
			data: TINY_PNG
		}
	])
}

describe('EPUB metadata & client HTML conversion', () => {
	it('extracts lightweight metadata from EPUB buffer on backend', async () => {
		const epubBuffer = buildSampleEpub()
		const meta = await extractEpubMetadata(epubBuffer)

		expect(meta.title).toBe('Test EPUB Book')
		expect(meta.creator).toBe('Jane Author')
		expect(meta.description).toBe('A concise test book description.')
		expect(meta.coverBuffer).not.toBeNull()
		expect(Buffer.compare(meta.coverBuffer!, TINY_PNG)).toBe(0)
		expect(meta.chaptersCount).toBe(2)
		expect(meta.readingTime).toBeGreaterThanOrEqual(1)
		expect(meta.pagesCount).toBeGreaterThanOrEqual(1)
	})

	it('rejects invalid non-EPUB buffers', async () => {
		await expect(
			extractEpubMetadata(Buffer.from('not a valid epub archive'))
		).rejects.toThrow()
	})

	it('unpacks deflated EPUB bytes into reader HTML sections on client', () => {
		const epubBuffer = buildSampleEpub()
		const parsed = parseEpubToReaderHtml(new Uint8Array(epubBuffer), {
			title: 'Test EPUB Book',
			pictureUrl: 'https://cdn.example.com/cover.jpg'
		})

		expect(parsed.chapters).toHaveLength(1)
		expect(parsed.chapters[0]?.title).toBe('Test EPUB Book')
		expect(parsed.chapters[0]?.children).toHaveLength(2)
		expect(parsed.chapters[0]?.children[0]?.name).toBe('Opening Scene')
		expect(parsed.chapters[0]?.children[1]?.name).toBe('Final Scene')

		const ch1Link = parsed.chapters[0]!.children[0]!.link
		const ch2Link = parsed.chapters[0]!.children[1]!.link

		expect(parsed.file).toContain('<div id="scroll-container">')
		expect(parsed.file).toContain(
			`<section id="${ch1Link}" data-epub-spine="1" data-reader-chapter="1" data-title="Opening Scene">`
		)
		expect(parsed.file).toContain(
			`<section id="${ch2Link}" data-epub-spine="1" data-reader-chapter="1" data-title="Final Scene">`
		)
		expect(parsed.file).toContain('<a id="start-anchor"></a>')
		expect(parsed.file).toContain('href="#ending"')
		expect(parsed.file).toContain(
			`data:image/png;base64,${TINY_PNG.toString('base64')}`
		)
		expect(parsed.file).not.toContain('<h4>Chapter 1</h4>')
		expect(parsed.file).not.toContain('cdn.example.com/cover.jpg')
		expect(parsed.file).not.toContain('<script>')
	})

	it('preserves scoped CSS, expands SVG raster images, respects fragment TOCs, and avoids fake Chapter 1 names', () => {
		const seStyleEpub = buildZipBuffer([
			{
				name: 'mimetype',
				data: Buffer.from('application/epub+zip', 'utf8'),
				deflate: false
			},
			{
				name: 'META-INF/container.xml',
				data: Buffer.from(
					`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/content.opf',
				data: Buffer.from(
					`<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>Rich EPUB Book</dc:title>
    <dc:creator>Standard Ebooks</dc:creator>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="css" href="styles/book.css" media-type="text/css"/>
    <item id="diagram" href="images/diagram.png" media-type="image/png"/>
    <item id="titlepage" href="text/titlepage.xhtml" media-type="application/xhtml+xml"/>
    <item id="ch1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine>
    <itemref idref="titlepage"/>
    <itemref idref="ch1"/>
  </spine>
</package>`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/nav.xhtml',
				data: Buffer.from(
					`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
  <body>
    <nav epub:type="toc" id="toc">
      <ol>
        <li><a href="text/ch1.xhtml">Chapter I</a></li>
        <li><a href="text/ch1.xhtml#ending">Epilogue</a></li>
      </ol>
    </nav>
  </body>
</html>`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/styles/book.css',
				data: Buffer.from(
					`@import "unused.css";
@page { margin: 1cm; }
html, body { font-family: serif; height: 100vh; overflow: hidden; }
.ornament { background-image: url('../images/diagram.png'); }`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/text/titlepage.xhtml',
				data: Buffer.from(
					`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <head><link rel="stylesheet" href="../styles/book.css"/></head>
  <body><section epub:type="titlepage"><h1>Rich EPUB Book</h1></section></body>
</html>`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/text/ch1.xhtml',
				data: Buffer.from(
					`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:xlink="http://www.w3.org/1999/xlink">
  <head>
    <link rel="stylesheet" href="../styles/book.css"/>
    <style>p.lead { text-indent: 0; }</style>
  </head>
  <body>
    <figure><svg viewBox="0 0 100 100"><image xlink:href="../images/diagram.png" width="100" height="100"/></svg></figure>
    <p class="lead">First chapter body.</p>
    <p id="ending">Closing words.</p>
  </body>
</html>`,
					'utf8'
				)
			},
			{
				name: 'OEBPS/images/diagram.png',
				data: TINY_PNG
			}
		])

		const parsed = parseEpubToReaderHtml(new Uint8Array(seStyleEpub), {
			title: 'Rich EPUB Book'
		})

		expect(parsed.chapters[0]?.children).toEqual([
			{ name: 'Chapter I', link: 'epub-sec-2' },
			{ name: 'Epilogue', link: 'ending' }
		])
		expect(parsed.file).toContain(
			'<section id="epub-sec-1" data-epub-spine="1" data-title="">'
		)
		expect(parsed.file).toContain(
			'<section id="epub-sec-2" data-epub-spine="1" data-reader-chapter="1" data-title="Chapter I">'
		)
		expect(parsed.file).toContain(
			'<p id="ending" data-reader-chapter="1" data-title="Epilogue">'
		)
		expect(parsed.file).toContain(
			`<img src="data:image/png;base64,${TINY_PNG.toString('base64')}" style="max-width: 100%; height: auto;" />`
		)
		expect(parsed.file).toContain('#scroll-container .ornament')
		expect(parsed.file).toContain('#epub-sec-2 p.lead')
		expect(parsed.file).toContain(
			`url("data:image/png;base64,${TINY_PNG.toString('base64')}")`
		)
		expect(parsed.file).not.toContain('@page')
		expect(parsed.file).not.toContain('@import')
		expect(parsed.file).not.toContain('<h4>Chapter')
		expect(parsed.file).not.toContain('Chapter 1')
		expect(parsed.file).not.toContain('height: 100vh')
		expect(parsed.file).not.toContain('overflow: hidden')
	})

	it('generates top-padded scrollable reader HTML, intercepts link clicks for confirmation, and scrolls by chapter/progress', () => {
		const loadMobileModule = (relPath: string, mocks: Record<string, unknown> = {}) => {
			const filePath = resolve(
				import.meta.dirname,
				'../../../../mobile/src/screens/reader',
				relPath
			)
			const source = readFileSync(filePath, 'utf8')
			const transpiled = ts.transpileModule(source, {
				compilerOptions: {
					module: ts.ModuleKind.CommonJS,
					target: ts.ScriptTarget.ES2022
				}
			})
			const exports: Record<string, unknown> = {}
			const customRequire = (id: string) => {
				if (id in mocks) return mocks[id]
				throw new Error(`Unexpected require in ${relPath}: ${id}`)
			}
			const runner = new Function('exports', 'require', transpiled.outputText)
			runner(exports, customRequire)
			return exports
		}

		const { calculateProgress, scrollCalculateProgress } = loadMobileModule(
			'scripts/calculate-progress.ts'
		) as { calculateProgress: string; scrollCalculateProgress: string }
		const { utilsScripts } = loadMobileModule('scripts/utils-scripts.ts') as {
			utilsScripts: string
		}
		const { autoScrollScript } = loadMobileModule('scripts/auto-scroll.ts') as {
			autoScrollScript: string
		}
		const { getStyleTag, getReaderTopPadding } = loadMobileModule(
			'injections/styles-injection.ts',
			{
				'@/utils/dimensions': { windowWidth: 390 },
				'@/shared/colors': { Color: { transparent: 'transparent' } }
			}
		) as {
			getStyleTag: (props: Record<string, unknown>) => string
			getReaderTopPadding: (padding: number, topInset?: number) => number
		}
		const { composeReaderViewHtml } = loadMobileModule(
			'injections/compose-html-injection.ts',
			{
				'@/screens/reader/scripts/auto-scroll': { autoScrollScript },
				'@/screens/reader/scripts/calculate-progress': {
					calculateProgress,
					scrollCalculateProgress
				},
				'@/screens/reader/scripts/html-elements/finish-book': {
					finishBookButton: '<div class="finish-book-button-container"></div>'
				},
				'@/screens/reader/scripts/html-elements/select-menu': {
					selectMenuHtml: '<div id="select-menu"></div>'
				},
				'@/screens/reader/scripts/mark-select': {
					markSelectScript: 'function wrapReactionsInMarkTag() {}'
				},
				'@/screens/reader/scripts/text-selection-scripts': {
					onSelectTextScript: '',
					selectMenuActions: '',
					textSelectMenu: ''
				},
				'@/screens/reader/scripts/utils-scripts': { utilsScripts }
			}
		) as {
			composeReaderViewHtml: (props: Record<string, unknown>) => string
		}

		const themeCss = getStyleTag({
			fontSize: 18,
			font: { title: 'Fira Sans', fontFamily: 'FiraSans' },
			padding: 14,
			lineHeight: 1.5,
			topInset: 44,
			bottomInset: 34,
			colorScheme: {
				slug: 'dark',
				statusBar: 'light',
				colorPalette: {
					text: '#ffffff',
					primary: '#38bdf8',
					secondary: '#a855f7',
					textSelection: '#334155',
					background: { normal: '#111111', darker: '#0a0a0a', lighter: '#1f1f1f' },
					mark: { background: '#fef08a', text: '#000000', hoverBackground: '#fde047' }
				}
			}
		})

		const expectedTopPadding = getReaderTopPadding(14, 44)
		expect(expectedTopPadding).toBe(102)
		expect(themeCss).toContain(`padding-top: ${expectedTopPadding}px !important`)
		expect(themeCss).toContain('overflow: visible !important;')
		expect(themeCss).not.toContain('overscroll-behavior: none')

		const html = composeReaderViewHtml({
			title: 'Reader Book',
			picture: '',
			fontFacesCss: '',
			defaultProperties: {
				scrollPosition: 0,
				theme: themeCss,
				reactions: []
			},
			file: `
        <div id="scroll-container">
          <section id="epub-sec-1" data-epub-spine="1" data-reader-chapter="1" data-title="Chapter 1">
            <p>Start <a id="ext-link" href="https://example.com/notes">external reference</a></p>
          </section>
          <section id="epub-sec-2" data-epub-spine="1" data-reader-chapter="1" data-title="Chapter 2">
            <p>Second chapter content</p>
          </section>
        </div>
      `
		})

		expect(html).toContain('<!DOCTYPE html>')

		const posted: Array<{ type: string; payload?: Record<string, unknown> }> = []
		const scrollCalls: Array<{ top: number }> = []

		const dom = new JSDOM(html, {
			runScripts: 'dangerously',
			url: 'https://booknex.local/',
			beforeParse(window) {
				;(window as unknown as Record<string, unknown>).ReactNativeWebView = {
					postMessage: (raw: string) => {
						posted.push(JSON.parse(raw))
					}
				}
				window.requestAnimationFrame = cb => {
					cb(0)
					return 0
				}
				window.scrollTo = ((arg1: unknown, arg2?: unknown) => {
					const top =
						typeof arg1 === 'object' && arg1 !== null
							? Number((arg1 as { top?: number }).top ?? 0)
							: Number(arg2 ?? 0)
					scrollCalls.push({ top })
					Object.defineProperty(window, 'scrollY', {
						value: top,
						configurable: true
					})
				}) as typeof window.scrollTo
			}
		})

		const doc = dom.window.document
		Object.defineProperty(doc.documentElement, 'scrollHeight', {
			value: 3000,
			configurable: true
		})
		Object.defineProperty(dom.window, 'innerHeight', {
			value: 800,
			configurable: true
		})

		const sec1 = doc.getElementById('epub-sec-1')!
		const sec2 = doc.getElementById('epub-sec-2')!
		sec1.getBoundingClientRect = () =>
			({ top: 70 - Number(dom.window.scrollY || 0), height: 1100, left: 0, bottom: 1170, right: 390, width: 390, x: 0, y: 0, toJSON() {} })
		sec2.getBoundingClientRect = () =>
			({ top: 1200 - Number(dom.window.scrollY || 0), height: 1500, left: 0, bottom: 2700, right: 390, width: 390, x: 0, y: 0, toJSON() {} })

		// 1. Clicking any link inside the book triggers confirmation popup payload without direct navigation.
		const extLink = doc.getElementById('ext-link')!
		const clickEvent = new dom.window.MouseEvent('click', {
			bubbles: true,
			cancelable: true
		})
		extLink.dispatchEvent(clickEvent)
		expect(clickEvent.defaultPrevented).toBe(true)
		expect(posted.some(m => m.type === 'link-press' && m.payload?.href === 'https://example.com/notes')).toBe(true)

		// 2. scrollToChapter scrolls accurately to chapter 2 and updates active chapter.
		const win = dom.window as unknown as {
			scrollToChapter: (link: string) => boolean
			scrollToProgress: (ratio: number) => void
		}
		expect(win.scrollToChapter('epub-sec-2')).toBe(true)
		expect(scrollCalls[scrollCalls.length - 1]?.top).toBeGreaterThan(1000)
		const scrollEventsAfterChapter = posted.filter(m => m.type === 'scroll')
		const latestChapterPayload =
			scrollEventsAfterChapter[scrollEventsAfterChapter.length - 1]?.payload as {
				chapter?: { chapterLink?: string; chapterTitle?: string }
			}
		expect(latestChapterPayload.chapter?.chapterLink).toBe('epub-sec-2')
		expect(latestChapterPayload.chapter?.chapterTitle).toBe('Chapter 2')

		// 3. scrollToProgress(0.5) scrolls to half of scrollable height (1100px) and syncs auto-scroll virtualTop.
		win.scrollToProgress(0.5)
		expect(scrollCalls[scrollCalls.length - 1]?.top).toBe(1100)
		const autoScrollApi = dom.window as unknown as {
			setFocusAutoScroll: (enabled: boolean, pxPerSec?: number) => void
			updateFocusScrollSpeed: (pxPerSec: number) => void
			__readerAutoScrollState: { virtualTop: number; pxPerSec: number }
		}
		expect(typeof autoScrollApi.setFocusAutoScroll).toBe('function')
		expect(typeof autoScrollApi.updateFocusScrollSpeed).toBe('function')
		expect(autoScrollApi.__readerAutoScrollState.virtualTop).toBe(1100)
		autoScrollApi.updateFocusScrollSpeed(28)
		expect(autoScrollApi.__readerAutoScrollState.pxPerSec).toBe(28)
	})
})
