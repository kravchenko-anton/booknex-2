import { readFileSync } from 'node:fs'
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import type * as VitestNamespace from 'vitest'
import { extractEpubMetadata } from '../book/helpers/extract-epub-metadata.js'
import { getServerBookHtml } from '../shared/helpers/getBookHtml.js'
import { slugify } from '../shared/helpers/slugify.js'
import {
	type MigrateBookInput,
	type MigrationDatabaseClient,
	migrateStoredBooksToEpub
} from './migrate-json-to-epub.helper.js'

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
		'../../../mobile/src/screens/reader/functions/epub-to-html.ts'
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
		if (id.endsWith('getBookHtml')) return { getServerBookHtml }
		if (id.endsWith('slugify')) return { slugify }
		throw new Error(`Unexpected require: ${id}`)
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

async function exists(filePath: string): Promise<boolean> {
	try {
		await access(filePath)
		return true
	} catch {
		return false
	}
}

describe('migrateStoredBooksToEpub', () => {
	it('converts stored JSON books with images into EPUBs and cleans old files safely', async () => {
		const storageDir = await mkdtemp(join(tmpdir(), 'booknex-migrate-'))
		try {
			await mkdir(join(storageDir, 'ebooks'), { recursive: true })
			await mkdir(join(storageDir, 'imagesInBook'), { recursive: true })
			await mkdir(join(storageDir, 'booksCovers'), { recursive: true })

			const oldJsonRel = 'ebooks/100-sample-book.json'
			const alreadyEpubRel = 'ebooks/200-already-epub.epub'
			const bookImageRel = 'imagesInBook/100-figure.png'
			const sharedImageRel = 'imagesInBook/300-shared.png'
			const coverRel = 'booksCovers/100-cover.png'

			await writeFile(join(storageDir, bookImageRel), TINY_PNG)
			await writeFile(join(storageDir, sharedImageRel), TINY_PNG)
			await writeFile(join(storageDir, coverRel), TINY_PNG)
			await writeFile(join(storageDir, alreadyEpubRel), Buffer.from('PK\x03\x04'))

			const storedJson = [
				{
					id: 'vol-1',
					title: 'Sample Migrated Book',
					chapters: [
						{
							id: '1',
							name: 'Chapter One',
							romanNumber: 'I',
							readingTime: 2,
							text: `<p>First paragraph.<br>With break.</p><img src="${bookImageRel}" alt="Fig"/><img src="imagesInBook/300-shared.png" alt="Shared"/>`
						},
						{
							id: '2',
							name: 'Chapter Two',
							romanNumber: 'II',
							readingTime: 3,
							text: `<p>Inline image:</p><img src="data:image/png;base64,${TINY_PNG.toString('base64')}" alt="Inline"/>`
						}
					]
				}
			]
			await writeFile(
				join(storageDir, oldJsonRel),
				JSON.stringify(storedJson),
				'utf8'
			)

			const brokenJsonRel = 'ebooks/300-broken.json'
			await writeFile(
				join(storageDir, brokenJsonRel),
				JSON.stringify([
					{
						id: 'broken',
						title: 'Broken Book',
						chapters: [
							{
								id: '1',
								name: 'Only chapter',
								romanNumber: 'I',
								readingTime: 1,
								text: `<img src="${sharedImageRel}"/>`
							}
						]
					}
				]),
				'utf8'
			)
			// Corrupt JSON so the second JSON book fails conversion and keeps sharedImageRel referenced.
			const invalidJsonRel = 'ebooks/400-invalid.json'
			await writeFile(join(storageDir, invalidJsonRel), '{not-valid-json', 'utf8')

			const books: MigrateBookInput[] = [
				{
					id: 'book-1',
					slug: 'sample-migrated-book',
					title: 'Sample Migrated Book',
					description: 'Converted from legacy JSON.',
					picture: coverRel,
					ebook: oldJsonRel,
					authorName: 'Test Writer'
				},
				{
					id: 'book-2',
					slug: 'already-epub',
					title: 'Already EPUB',
					description: 'Already migrated',
					picture: coverRel,
					ebook: alreadyEpubRel,
					authorName: 'Test Writer'
				},
				{
					id: 'book-3',
					slug: 'broken-book',
					title: 'Broken Book',
					description: 'Still fails later if not migrated — wait let us test missing json instead',
					picture: coverRel,
					ebook: invalidJsonRel,
					authorName: 'Test Writer'
				}
			]

			const db: MigrationDatabaseClient = {
				async findAllBooks() {
					return books.map(b => ({ ...b }))
				},
				async updateBookEbook(bookId, newEbookPath) {
					const target = books.find(b => b.id === bookId)
					if (target) target.ebook = newEbookPath
				}
			}

			// First test dryRun makes zero mutations.
			const drySummary = await migrateStoredBooksToEpub({
				db,
				storagePath: storageDir,
				dryRun: true,
				log: () => {},
				warn: () => {}
			})
			expect(drySummary).toEqual({
				totalBooks: 3,
				migrated: 1,
				skipped: 1,
				failed: 1,
				deletedJsonFiles: 0,
				deletedImageFiles: 0
			})
			expect(books[0]!.ebook).toBe(oldJsonRel)

			// Add another remaining JSON book referencing sharedImageRel whose update throws,
			// or point book-3 to valid brokenJsonRel and simulate DB failure?
			// Simpler: test real migration now; also put an untouched valid JSON referencing sharedImageRel that fails update.
			books.push({
				id: 'book-4',
				slug: 'remaining-json',
				title: 'Remaining JSON',
				description: 'Still JSON',
				picture: coverRel,
				ebook: brokenJsonRel,
				authorName: 'Test Writer'
			})
			const failingDb: MigrationDatabaseClient = {
				async findAllBooks() {
					return books.map(b => ({ ...b }))
				},
				async updateBookEbook(bookId, newEbookPath) {
					if (bookId === 'book-4') {
						throw new Error('Simulated DB error')
					}
					const target = books.find(b => b.id === bookId)
					if (target) target.ebook = newEbookPath
				}
			}

			const summary = await migrateStoredBooksToEpub({
				db: failingDb,
				storagePath: storageDir,
				log: () => {},
				warn: () => {}
			})

			expect(summary.migrated).toBe(1)
			expect(summary.skipped).toBe(1)
			expect(summary.failed).toBe(2)
			expect(summary.deletedJsonFiles).toBe(1)
			expect(summary.deletedImageFiles).toBe(1)

			// DB book-1 updated to .epub and old JSON + exclusive image removed.
			expect(books[0]!.ebook).toMatch(/^ebooks\/.*-sample-migrated-book\.epub$/)
			expect(await exists(join(storageDir, oldJsonRel))).toBe(false)
			expect(await exists(join(storageDir, bookImageRel))).toBe(false)

			// Cover and shared image referenced by still-unmigrated book-4 must stay!
			expect(await exists(join(storageDir, coverRel))).toBe(true)
			expect(await exists(join(storageDir, sharedImageRel))).toBe(true)

			// Generated EPUB must pass both backend extractEpubMetadata and client parseEpubToReaderHtml!
			const generatedEpubBuffer = await readFile(join(storageDir, books[0]!.ebook))
			const meta = await extractEpubMetadata(generatedEpubBuffer)
			expect(meta.title).toBe('Sample Migrated Book')
			expect(meta.creator).toBe('Test Writer')
			expect(meta.chaptersCount).toBe(2)
			expect(meta.coverBuffer).not.toBeNull()

			const readerParsed = parseEpubToReaderHtml(
				new Uint8Array(generatedEpubBuffer),
				{ title: 'Sample Migrated Book' }
			)
			expect(readerParsed.chapters[0]?.children).toHaveLength(2)
			expect(readerParsed.chapters[0]?.children[0]?.name).toBe('Chapter One')
			expect(readerParsed.chapters[0]?.children[1]?.name).toBe('Chapter Two')
			expect(readerParsed.file).toContain(
				`data:image/png;base64,${TINY_PNG.toString('base64')}`
			)
		} finally {
			await rm(storageDir, { recursive: true, force: true })
		}
	})
})
