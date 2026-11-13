import epubModule from 'epub2'

type EPubInstance = {
	flow: Array<{ id?: string; title?: string }>
	metadata: {
		title?: string
		creator?: string
		description?: string
		cover?: string
	}
	listImage: () => Array<{
		id?: string
		href?: string
		mediaType?: string
		'media-type'?: string
	}>
	on: (event: string, callback: (...args: unknown[]) => void) => void
	parse: () => void
	getImage: (
		id: string,
		callback: (error: unknown, data?: Buffer) => void
	) => void
	getChapter: (
		id: string,
		callback: (error: unknown, text?: string) => void
	) => void
}

const EPub = ((epubModule as { default?: unknown }).default ??
	epubModule) as new (
	file: unknown,
	imageRoot: string,
	chapterRoot: string
) => EPubInstance

const WORDS_PER_MINUTE = 200
const CHARACTERS_PER_PAGE = 2000

export interface ExtractedEpubMetadata {
	title?: string
	creator?: string
	description?: string
	coverBuffer: Buffer | null
	readingTime: number
	pagesCount: number
	chaptersCount: number
}

function stripHtmlTags(html: string): string {
	return html
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
}

function parseEpubBuffer(buffer: Buffer): Promise<EPubInstance> {
	return new Promise((resolve, reject) => {
		let settled = false
		const epub = new EPub(buffer as unknown as string, '/images/', '/chapters/')

		const finishReject = (error: unknown) => {
			if (settled) return
			settled = true
			reject(error instanceof Error ? error : new Error(String(error)))
		}

		const finishResolve = () => {
			if (settled) return
			settled = true
			resolve(epub)
		}

		epub.on('error', finishReject)
		epub.on('end', finishResolve)

		try {
			epub.parse()
		} catch (error) {
			finishReject(error)
		}
	})
}

async function readCoverBuffer(epub: EPubInstance): Promise<Buffer | null> {
	const images = epub.listImage() || []
	const coverId =
		typeof epub.metadata?.cover === 'string' ? epub.metadata.cover : undefined

	const candidate =
		(coverId && images.find(image => image.id === coverId)) ||
		images.find(
			image =>
				image.id?.toLowerCase().includes('cover') ||
				image.href?.toLowerCase().includes('cover')
		) ||
		images[0]

	const targetId = candidate?.id || coverId
	if (!targetId) return null

	return new Promise(resolve => {
		try {
			epub.getImage(targetId, (error, data) => {
				if (error || !data) {
					resolve(null)
					return
				}
				resolve(data)
			})
		} catch {
			resolve(null)
		}
	})
}

function readChapterText(epub: EPubInstance, chapterId?: string): Promise<string> {
	if (!chapterId) return Promise.resolve('')
	return new Promise(resolve => {
		try {
			epub.getChapter(chapterId, (error, text) => {
				if (error || !text) {
					resolve('')
					return
				}
				resolve(text)
			})
		} catch {
			resolve('')
		}
	})
}

export async function extractEpubMetadata(
	buffer: Buffer
): Promise<ExtractedEpubMetadata> {
	const epub = await parseEpubBuffer(buffer)
	const coverBuffer = await readCoverBuffer(epub)

	const chapterHtmls = await Promise.all(
		(epub.flow || []).map(chapter => readChapterText(epub, chapter.id))
	)

	let chaptersCount = 0
	let words = 0
	let chars = 0

	for (const html of chapterHtmls) {
		if (!html.trim()) continue
		chaptersCount += 1
		const plain = stripHtmlTags(html)
		if (!plain) continue
		chars += plain.length
		words += plain.split(/\s+/).filter(Boolean).length
	}

	const rawDescription = epub.metadata?.description
		? stripHtmlTags(epub.metadata.description)
		: undefined

	return {
		title: epub.metadata?.title?.trim() || undefined,
		creator: epub.metadata?.creator?.trim() || undefined,
		description: rawDescription || undefined,
		coverBuffer,
		chaptersCount,
		readingTime:
			chaptersCount > 0 ? Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)) : 0,
		pagesCount:
			chaptersCount > 0 ? Math.max(1, Math.ceil(chars / CHARACTERS_PER_PAGE)) : 0
	}
}
