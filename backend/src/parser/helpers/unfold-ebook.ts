import type { BaseChapter } from '../../book/ebook/ebook.dto.js'
import type { UnfoldOutput } from '../parser.dto.js'
import prettifyModule from '@liquify/prettify'
import { HttpStatus } from '@nestjs/common'
import epubModule from 'epub2'

const prettify = prettifyModule as {
	format?: (source: string, options: object) => Promise<string>
}
const EPub = ((epubModule as { default?: unknown }).default ??
	epubModule) as new (
	file: unknown,
	imageRoot: string,
	chapterRoot: string
) => {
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
	}>
	on: (event: string, callback: () => void) => void
	parse: () => void
	getImage: (
		id: string,
		callback: (error: unknown, data: Buffer) => void
	) => void
	getChapter: (
		id: string,
		callback: (error: unknown, text: string) => void
	) => void
}
import { adminErrors, globalErrors } from '../../shared/errors.js'
import { JSDOM } from 'jsdom'
import { serverError } from '../../utils/helpers/server-error.js'

const textTags = new Set(['A', 'H2', 'H1', 'H3', 'H4', 'H5', 'H6', 'P'])

export const clearHtmlElement = (element: Element): Element => {
	console.log(element.tagName, 'element.tagName')
	const attributes = element.getAttributeNames()
	for (const attribute of attributes) {
		if (attribute === 'src') continue
		element.removeAttribute(attribute)
	}

	if (textTags.has(element.tagName) && element.textContent === '')
		element.remove()
	if (element.tagName === 'svg') element.remove()
	if (element.tagName === 'iframe') element.remove()
	if (element.tagName === 'script') element.remove()
	if (element.tagName === 'style') element.remove()
	if (element.tagName === 'table') element.remove()
	if (element.tagName === 'TABLE') element.remove()
	if (element.tagName === 'SUP') element.remove()
	if (element.tagName === 'SUB') element.remove()
	if (element.tagName === 'hr') element.remove()
	if (element.tagName === 'HR') element.remove()
	return element
}

export const updatedContent = async (text: string) => {
	const dom = new JSDOM(String(text))

	const clearElements = dom.window.document.querySelectorAll('*')
	const elements = [...clearElements].map(element => clearHtmlElement(element))
	for (const element of elements) {
		if (
			(element.tagName === 'a' ||
				element.tagName === 'A' ||
				element.tagName === 'p' ||
				element.tagName === 'P') &&
			element.childElementCount > 1
		) {
			const div = dom.window.document.createElement('div')
			div.innerHTML = element.innerHTML
			element.replaceWith(div)
		}
	}
	if (!prettify.format) {
		throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
	}
	return prettify
		.format(dom.window.document.body?.innerHTML || '', {
			language: 'html',
			indentSize: 2,
			endNewline: true
		})
		.then((formatted: string) => formatted)
}

const insertIdToImages = (
	text: string,
	imagesData: {
		id: string
		href: string
		data: Buffer
	}[]
) => {
	const dom = new JSDOM(text)
	const images = dom.window.document.querySelectorAll('img')
	for (const img of images) {
		const imgData = imagesData.find(data => '/images/' + data.href === img.src)

		if (!imgData) {
			console.log(imagesData, 'no imgData')
			img.remove()
		}
		if (imgData?.id.startsWith('cover')) {
			console.log('cover')
			img.remove()
		}

		console.log(imgData, 'imgData')
		img.setAttribute('id', imgData?.id || '')
		img.setAttribute('alt', img.src)
		img.removeAttribute('src')
	}
	return dom.window.document.body?.innerHTML || ''
}

export const getEbook = async (buffer: Buffer) =>
	new Promise(resolve => {
		const epub = new EPub(buffer as unknown as string, '/images/', '/chapters/')
		epub.on('end', function () {
			const images = epub.listImage()
			const finalAnswer: UnfoldOutput = {
				images: [],
				chapters: []
			}
			const imgData: {
				id: string
				href: string
				mimeType: string
				data: Buffer
			}[] = []
			for (const img of images) {
				if (!img.id) return
				epub.getImage(img.id, (_error: unknown, data: Buffer) => {
					if (!data) return null
					return imgData.push({
						id: img.id || '',
						href: img.href || '',
						data: data,
						mimeType: img.mediaType || 'image/jpeg'
					})
				})
			}

			const flow: Promise<BaseChapter | null>[] = epub.flow.map(
				(chapter: { id?: string; title?: string }, index: number) =>
					new Promise<BaseChapter | null>(resolve => {
						try {
							if (!chapter.id) return
							epub.getChapter(chapter.id, async (error: unknown, text: string) => {
								if (error) return null
								if (!text) return null
								const finalContent = await updatedContent(text)
								resolve({
									id: (index + 1).toString(),
									name: String(chapter.title),
									text: finalContent
								})
								return null
							})
						} catch {
							throw serverError(
								HttpStatus.BAD_REQUEST,
								adminErrors.invalidChapter
							)
						}
					})
			)
			Promise.all(flow)
				.then((chapters: (BaseChapter | null)[]) => {
					const validChapters = chapters.filter(
						chapter => chapter?.text !== null
					)
					finalAnswer.images = imgData.map(img => ({
						id: img.id,
						href: img.href,
						mimeType: img.mimeType,
						data: img.data.toString('base64')
					}))
					console.log(imgData, 'imgData before')
					finalAnswer.chapters = validChapters.map((chapter, index) => ({
						id: String(index + 1),
						name: chapter?.name || '',
						text: insertIdToImages(chapter?.text || '', imgData)
					}))
					resolve({
						images: finalAnswer.images.filter(img => img.id !== 'cover'),
						chapters: finalAnswer.chapters,
						metadata: {
							title: epub.metadata?.title,
							creator: epub.metadata?.creator,
							description: epub.metadata?.description,
							cover: epub.metadata?.cover
						}
					})
				})
				.catch(() =>
					serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
				)
		})
		epub.parse()
	}) as unknown as UnfoldOutput
