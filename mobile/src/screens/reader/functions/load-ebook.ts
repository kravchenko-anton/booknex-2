import api from '@/api'
import { getFileUrl } from '@/shared/api-config'
import type { EbookOutput } from '@/shared/api-client'
import {
	cacheDirectory,
	copyAsync,
	deleteAsync,
	documentDirectory,
	downloadAsync,
	EncodingType,
	getInfoAsync,
	makeDirectoryAsync,
	readAsStringAsync
} from 'expo-file-system/legacy'
import { parseEpubBase64ToReaderHtml } from './epub-to-html'

function getEpubCachePath(slug: string) {
	const baseDir = cacheDirectory ?? documentDirectory
	if (!baseDir) {
		throw new Error('Local file storage directory is unavailable')
	}
	const dir = `${baseDir.replace(/\/$/, '')}/epubs`
	const safeSlug = slug.replace(/[^a-zA-Z0-9._-]/g, '_') || 'book'
	return {
		dir,
		filePath: `${dir}/${safeSlug}.epub`
	}
}

export async function cacheLocalEpub(slug: string, sourceUri: string) {
	try {
		const { dir, filePath } = getEpubCachePath(slug)
		await makeDirectoryAsync(dir, { intermediates: true })
		await copyAsync({ from: sourceUri, to: filePath })
	} catch {
		// Remote download remains a fallback if local caching fails.
	}
}

async function ensureLocalEpubFile(slug: string, epubUrl: string) {
	const { dir, filePath } = getEpubCachePath(slug)
	const info = await getInfoAsync(filePath)
	const hasCached = info.exists && (!('size' in info) || info.size > 0)
	if (hasCached) return filePath

	await makeDirectoryAsync(dir, { intermediates: true })
	const result = await downloadAsync(epubUrl, filePath)
	if (result.status < 200 || result.status >= 300) {
		await deleteAsync(filePath, { idempotent: true }).catch(() => {})
		throw new Error(`Failed to download EPUB (${result.status})`)
	}
	return result.uri || filePath
}

export async function loadEbookBySlug(slug: string): Promise<EbookOutput> {
	const { data } = await api.ebook.ebookBySlug(slug)

	if (data.file && data.file.trim().length > 0) {
		return data
	}

	if (!data.ebook) {
		throw new Error('EPUB link is missing for this book')
	}

	const epubUrl = getFileUrl(data.ebook)
	const pictureUrl = data.picture ? getFileUrl(data.picture) : undefined

	const readAndParse = async (localPath: string) => {
		const base64 = await readAsStringAsync(localPath, {
			encoding: EncodingType.Base64
		})
		return parseEpubBase64ToReaderHtml(base64, {
			title: data.title,
			pictureUrl
		})
	}

	let localPath = await ensureLocalEpubFile(slug, epubUrl)
	let parsed
	try {
		parsed = await readAndParse(localPath)
	} catch {
		// Re-download once in case a cached EPUB was corrupted.
		const { filePath } = getEpubCachePath(slug)
		await deleteAsync(filePath, { idempotent: true }).catch(() => {})
		localPath = await ensureLocalEpubFile(slug, epubUrl)
		parsed = await readAndParse(localPath)
	}

	return {
		...data,
		file: parsed.file,
		chapters: parsed.chapters
	}
}
