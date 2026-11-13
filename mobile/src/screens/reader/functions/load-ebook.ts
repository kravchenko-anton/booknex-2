import api from '@/api'
import { getFileUrl } from '@/shared/api-config'
import type { EbookOutput } from '@/shared/api-client'
import { reportError } from '@/utils/error-tracking'
import {
	cacheDirectory,
	copyAsync,
	deleteAsync,
	documentDirectory,
	downloadAsync,
	EncodingType,
	getInfoAsync,
	makeDirectoryAsync,
	readAsStringAsync,
	readDirectoryAsync
} from 'expo-file-system/legacy'
import { parseEpubBase64ToReaderHtml } from './epub-to-html'

function hashPathKey(value: string): string {
	let hash = 2166136261
	for (let i = 0; i < value.length; i++) {
		hash ^= value.charCodeAt(i)
		hash = Math.imul(hash, 16777619)
	}
	return (hash >>> 0).toString(36)
}

function getEpubCachePaths(slug: string, versionKey?: string) {
	const baseDir = cacheDirectory ?? documentDirectory
	if (!baseDir) {
		throw new Error('Local file storage directory is unavailable')
	}
	const dir = `${baseDir.replace(/\/$/, '')}/epubs`
	const safeSlug = slug.replace(/[^a-zA-Z0-9._-]/g, '_') || 'book'
	const suffix = versionKey ? `-${hashPathKey(versionKey)}` : ''
	return {
		dir,
		safeSlug,
		filePath: `${dir}/${safeSlug}${suffix}.epub`
	}
}

async function pruneOldEpubVersions(
	dir: string,
	safeSlug: string,
	keepFilePath: string
) {
	try {
		const entries = await readDirectoryAsync(dir)
		const keepName = keepFilePath.split('/').pop()
		await Promise.all(
			entries
				.filter(
					name =>
						name !== keepName &&
						name.endsWith('.epub') &&
						(name === `${safeSlug}.epub` ||
							name.startsWith(`${safeSlug}-`))
				)
				.map(name =>
					deleteAsync(`${dir}/${name}`, { idempotent: true }).catch(() => {})
				)
		)
	} catch {
		// Directory may not exist yet.
	}
}

export async function cacheLocalEpub(
	slug: string,
	sourceUri: string,
	ebookKey?: string
) {
	try {
		const { dir, safeSlug, filePath } = getEpubCachePaths(slug, ebookKey)
		await makeDirectoryAsync(dir, { intermediates: true })
		await copyAsync({ from: sourceUri, to: filePath })
		await pruneOldEpubVersions(dir, safeSlug, filePath)
	} catch (error) {
		reportError(error, {
			scope: 'reader:cache-epub',
			action: 'Cache EPUB locally',
			level: 'warning',
			extra: { slug }
		})
	}
}

async function ensureLocalEpubFile(
	slug: string,
	ebookKey: string,
	epubUrl: string
) {
	const { dir, safeSlug, filePath } = getEpubCachePaths(slug, ebookKey)
	const info = await getInfoAsync(filePath)
	const hasCached = info.exists && (!('size' in info) || info.size > 0)
	if (hasCached) return filePath

	await makeDirectoryAsync(dir, { intermediates: true })
	await pruneOldEpubVersions(dir, safeSlug, filePath)
	const result = await downloadAsync(epubUrl, filePath)
	if (result.status < 200 || result.status >= 300) {
		await deleteAsync(filePath, { idempotent: true }).catch(() => {})
		throw new Error(`Failed to download EPUB (${result.status})`)
	}
	return result.uri || filePath
}

export async function loadEbookBySlug(slug: string): Promise<EbookOutput> {
	const { data } = await api.ebook.ebookBySlug(slug)

	const cleanPath = data.ebook?.split('?')[0]?.toLowerCase() ?? ''
	if (data.file && data.file.trim().length > 0 && cleanPath.endsWith('.json')) {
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

	let localPath = await ensureLocalEpubFile(slug, data.ebook, epubUrl)
	let parsed
	try {
		parsed = await readAndParse(localPath)
	} catch (error) {
		reportError(error, {
			scope: 'reader:epub-parse-retry',
			action: 'Retry parsing corrupted cached EPUB',
			level: 'warning',
			extra: { slug }
		})
		// Re-download once in case a cached EPUB was corrupted.
		const { filePath } = getEpubCachePaths(slug, data.ebook)
		await deleteAsync(filePath, { idempotent: true }).catch(() => {})
		localPath = await ensureLocalEpubFile(slug, data.ebook, epubUrl)
		parsed = await readAndParse(localPath)
	}

	return {
		...data,
		file: parsed.file,
		chapters: parsed.chapters
	}
}
