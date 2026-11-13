import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { crc32, deflateRawSync } from 'node:zlib'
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
body { font-family: serif; }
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
	})
})
