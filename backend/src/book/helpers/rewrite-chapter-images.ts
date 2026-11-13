import { JSDOM } from 'jsdom'
import type { StorageService } from '../../storage/storage.service.js'

export async function rewriteChapterImages(
	chapters: Array<{ id: string; name: string; text: string }>,
	images: Array<{ id: string; href: string; mimeType: string; data: string }>,
	storageService: StorageService
) {
	const idToPath = new Map<string, string>()

	for (const image of images) {
		if (!image.id || image.id.startsWith('cover')) continue
		const ext = (image.mimeType.split('/')[1] || 'jpeg').replace('jpeg', 'jpg')
		const fileName = `${image.href.split('/').pop() || image.id}.${ext}`
		const { name } = await storageService.upload({
			folder: 'imagesInBook',
			file: Buffer.from(image.data, 'base64'),
			fileName
		})
		idToPath.set(image.id, name)
	}

	return chapters.map(chapter => {
		const dom = new JSDOM(chapter.text)
		for (const img of [...dom.window.document.querySelectorAll('img')]) {
			const id = img.getAttribute('id') || ''
			const path = idToPath.get(id)
			if (path) {
				img.setAttribute('src', path)
			} else {
				img.remove()
			}
		}
		return {
			...chapter,
			text: dom.window.document.body?.innerHTML || chapter.text
		}
	})
}
