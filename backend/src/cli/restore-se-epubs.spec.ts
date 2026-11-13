import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { crc32, deflateRawSync } from 'node:zlib'
import type * as VitestNamespace from 'vitest'
import { resolveCliStoragePath } from './cli-storage.js'
import {
	findBestCatalogMatch,
	parseStandardEbooksListHtml,
	type RestoreCatalogBook,
	type RestoreDatabaseClient,
	restoreStandardEbooksCatalog,
	type SeCatalogEntry
} from './restore-se-epubs.helper.js'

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

const TINY_PNG = Buffer.from(
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
	'base64'
)

function buildMinimalValidEpub(title: string, author: string): Buffer {
	const entries = [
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
    <dc:title>${title}</dc:title>
    <dc:creator>${author}</dc:creator>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="img" href="images/illus.png" media-type="image/png"/>
    <item id="ch1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/>
  </manifest>
  <spine>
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
  <body><nav epub:type="toc"><ol><li><a href="text/ch1.xhtml">Chapter One</a></li></ol></nav></body>
</html>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/text/ch1.xhtml',
			data: Buffer.from(
				`<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <body><h1>Chapter One</h1><p>Illustrated story text.</p><img src="../images/illus.png" alt="Illustration"/></body>
</html>`,
				'utf8'
			)
		},
		{
			name: 'OEBPS/images/illus.png',
			data: TINY_PNG
		}
	]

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
		localHeader.writeUInt32LE(crc, 14)
		localHeader.writeUInt32LE(payload.length, 18)
		localHeader.writeUInt32LE(entry.data.length, 22)
		localHeader.writeUInt16LE(nameBytes.length, 26)
		nameBytes.copy(localHeader, 30)

		const centralHeader = Buffer.alloc(46 + nameBytes.length)
		centralHeader.writeUInt32LE(0x02014b50, 0)
		centralHeader.writeUInt16LE(20, 4)
		centralHeader.writeUInt16LE(20, 6)
		centralHeader.writeUInt16LE(0x0800, 8)
		centralHeader.writeUInt16LE(method, 10)
		centralHeader.writeUInt32LE(crc, 16)
		centralHeader.writeUInt32LE(payload.length, 20)
		centralHeader.writeUInt32LE(entry.data.length, 24)
		centralHeader.writeUInt16LE(nameBytes.length, 28)
		centralHeader.writeUInt32LE(offset, 42)
		nameBytes.copy(centralHeader, 46)

		localChunks.push(localHeader, payload)
		centralChunks.push(centralHeader)
		offset += localHeader.length + payload.length
	}

	const centralDir = Buffer.concat(centralChunks)
	const eocd = Buffer.alloc(22)
	eocd.writeUInt32LE(0x06054b50, 0)
	eocd.writeUInt16LE(entries.length, 8)
	eocd.writeUInt16LE(entries.length, 10)
	eocd.writeUInt32LE(centralDir.length, 12)
	eocd.writeUInt32LE(offset, 16)

	return Buffer.concat([...localChunks, centralDir, eocd])
}

async function exists(filePath: string): Promise<boolean> {
	try {
		await access(filePath)
		return true
	} catch {
		return false
	}
}

describe('resolveCliStoragePath & restoreStandardEbooksCatalog', () => {
	it('resolves explicit STORAGE_PATH over mounted /storage check', async () => {
		const dir = await mkdtemp(join(tmpdir(), 'booknex-cli-storage-'))
		try {
			expect(resolveCliStoragePath('  /custom/storage  ', dir, '.storage')).toBe(
				'/custom/storage'
			)
			expect(resolveCliStoragePath('', dir, '.storage')).toBe(dir)
			expect(
				resolveCliStoragePath('', join(dir, 'does-not-exist'), '.storage')
			).toBe('.storage')
		} finally {
			await rm(dir, { recursive: true, force: true })
		}
	})

	it('parses Standard Ebooks HTML list and matches titles including "Title — Author"', () => {
		const html = `
      <ul>
        <li typeof="schema:Book" about="/ebooks/lewis-carroll/alices-adventures-in-wonderland">
          <p><a property="schema:name" href="/ebooks/lewis-carroll/alices-adventures-in-wonderland">Alice’s Adventures in Wonderland</a></p>
          <p class="author"><a href="/ebooks/lewis-carroll">Lewis Carroll</a></p>
        </li>
      </ul>
    `
		const parsed = parseStandardEbooksListHtml(html)
		expect(parsed).toHaveLength(1)
		expect(parsed[0]).toEqual({
			path: '/ebooks/lewis-carroll/alices-adventures-in-wonderland',
			title: 'Alice’s Adventures in Wonderland',
			author: 'Lewis Carroll',
			fileSlug: 'lewis-carroll_alices-adventures-in-wonderland',
			epubUrl:
				'https://standardebooks.org/ebooks/lewis-carroll/alices-adventures-in-wonderland/downloads/lewis-carroll_alices-adventures-in-wonderland.epub?source=download'
		})

		const matched = findBestCatalogMatch(
			{
				id: '1',
				slug: 'alices-adventures-in-wonderland',
				title: "Alice's Adventures in Wonderland — Lewis Carroll",
				authorName: 'Lewis Carroll',
				ebook: 'ebooks/old.epub',
				isPublic: true,
				ownerId: null
			},
			parsed
		)
		expect(matched?.fileSlug).toBe('lewis-carroll_alices-adventures-in-wonderland')
	})

	it('restores public catalog EPUBs via index and search fallback while preserving non-ebook fields and cleaning old files', async () => {
		const storageDir = await mkdtemp(join(tmpdir(), 'booknex-restore-'))
		try {
			await mkdir(join(storageDir, 'ebooks'), { recursive: true })
			await mkdir(join(storageDir, 'booksCovers'), { recursive: true })

			const oldMigratedEpub = 'ebooks/100-alice.epub'
			const oldJsonFile = 'ebooks/200-dracula.json'
			const sharedEpub = 'ebooks/300-shared.epub'
			const personalEpub = 'ebooks/400-personal.epub'
			const aliceCover = 'booksCovers/alice-cover.jpg'

			await writeFile(join(storageDir, oldMigratedEpub), Buffer.from('PK\x03\x04old'))
			await writeFile(join(storageDir, oldJsonFile), Buffer.from('{}'))
			await writeFile(join(storageDir, sharedEpub), Buffer.from('PK\x03\x04shared'))
			await writeFile(join(storageDir, personalEpub), Buffer.from('PK\x03\x04user'))
			await writeFile(join(storageDir, aliceCover), TINY_PNG)

			const books: RestoreCatalogBook[] = [
				{
					id: 'book-alice',
					slug: 'alice-custom-slug',
					title: "Alice's Adventures in Wonderland",
					authorName: 'Lewis Carroll',
					ebook: oldMigratedEpub,
					isPublic: true,
					ownerId: null
				},
				{
					id: 'book-dracula',
					slug: 'dracula-slug',
					title: 'Dracula — Bram Stoker',
					authorName: 'Bram Stoker',
					ebook: oldJsonFile,
					isPublic: true,
					ownerId: null
				},
				{
					id: 'book-user-upload',
					slug: 'my-private-notes',
					title: 'Dracula',
					authorName: 'Bram Stoker',
					ebook: personalEpub,
					isPublic: false,
					ownerId: 'user-123'
				},
				{
					id: 'book-unmatched',
					slug: 'rare-manual',
					title: 'Completely Custom Non-SE Book',
					authorName: 'Anon Writer',
					ebook: sharedEpub,
					isPublic: true,
					ownerId: null
				}
			]

			const updateCalls: Array<{
				bookId: string
				data: {
					ebook: string
					readingTime: number
					pagesCount: number
					chapters: number
				}
			}> = []

			const db: RestoreDatabaseClient = {
				async findAllBooks() {
					return books.map(b => ({ ...b }))
				},
				async updateBookEpubMetadata(bookId, data) {
					updateCalls.push({ bookId, data })
					const target = books.find(b => b.id === bookId)
					if (target) target.ebook = data.ebook
				}
			}

			const aliceSe: SeCatalogEntry = {
				path: '/ebooks/lewis-carroll/alices-adventures-in-wonderland',
				title: "Alice's Adventures in Wonderland",
				author: 'Lewis Carroll',
				fileSlug: 'lewis-carroll_alices-adventures-in-wonderland',
				epubUrl:
					'https://standardebooks.org/ebooks/lewis-carroll/alices-adventures-in-wonderland/downloads/lewis-carroll_alices-adventures-in-wonderland.epub?source=download'
			}
			const draculaSe: SeCatalogEntry = {
				path: '/ebooks/bram-stoker/dracula',
				title: 'Dracula',
				author: 'Bram Stoker',
				fileSlug: 'bram-stoker_dracula',
				epubUrl:
					'https://standardebooks.org/ebooks/bram-stoker/dracula/downloads/bram-stoker_dracula.epub?source=download'
			}

			let downloadedCount = 0
			const fetcher = {
				async fetchPopularCatalog() {
					return [aliceSe]
				},
				async searchCatalog(query: string) {
					if (query.toLowerCase().includes('dracula')) {
						return [draculaSe]
					}
					return []
				},
				async downloadEpub(entry: SeCatalogEntry) {
					downloadedCount += 1
					return buildMinimalValidEpub(entry.title, entry.author)
				}
			}

			const drySummary = await restoreStandardEbooksCatalog({
				db,
				storagePath: storageDir,
				fetcher,
				dryRun: true,
				log: () => {},
				warn: () => {}
			})
			expect(drySummary).toEqual({
				totalBooks: 4,
				eligibleBooks: 3,
				restored: 2,
				skipped: 1,
				unmatched: 1,
				failed: 0,
				deletedOldFiles: 0
			})
			expect(downloadedCount).toBe(0)
			expect(updateCalls).toHaveLength(0)

			const summary = await restoreStandardEbooksCatalog({
				db,
				storagePath: storageDir,
				fetcher,
				log: () => {},
				warn: () => {}
			})

			expect(summary).toEqual({
				totalBooks: 4,
				eligibleBooks: 3,
				restored: 2,
				skipped: 1,
				unmatched: 1,
				failed: 0,
				deletedOldFiles: 2
			})
			expect(downloadedCount).toBe(2)
			expect(updateCalls).toHaveLength(2)

			// Slugs and personal/unmatched books remained intact.
			expect(books[0]!.slug).toBe('alice-custom-slug')
			expect(books[0]!.ebook).toMatch(
				/^ebooks\/.*-lewis-carroll_alices-adventures-in-wonderland\.epub$/
			)
			expect(books[1]!.ebook).toMatch(/^ebooks\/.*-bram-stoker_dracula\.epub$/)
			expect(books[2]!.ebook).toBe(personalEpub)
			expect(books[3]!.ebook).toBe(sharedEpub)

			// Replaced files deleted; covers and untouched files remain.
			expect(await exists(join(storageDir, oldMigratedEpub))).toBe(false)
			expect(await exists(join(storageDir, oldJsonFile))).toBe(false)
			expect(await exists(join(storageDir, personalEpub))).toBe(true)
			expect(await exists(join(storageDir, sharedEpub))).toBe(true)
			expect(await exists(join(storageDir, aliceCover))).toBe(true)

			const aliceBuffer = await readFile(join(storageDir, books[0]!.ebook))
			expect(aliceBuffer[0]).toBe(0x50)
			expect(aliceBuffer[1]).toBe(0x4b)
		} finally {
			await rm(storageDir, { recursive: true, force: true })
		}
	})
})
