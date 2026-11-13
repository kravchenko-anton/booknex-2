import api from '@/api'
import { getFileUrl } from '@/shared/api-config'
import type { EbookOutput } from '@/shared/api-client'
import { QueryKeys } from '@/shared/utils/query-keys'
import { reportError } from '@/utils/error-tracking'
import type { QueryClient } from '@tanstack/react-query'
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
	readDirectoryAsync,
	writeAsStringAsync
} from 'expo-file-system/legacy'
import { parseEpubBase64ToReaderHtml } from './epub-to-html'

const PARSED_CACHE_VERSION = 1
const MAX_MEMORY_EBOOKS = 6
const REVALIDATE_COOLDOWN_MS = 5 * 60 * 1000

interface CachedEbookEntry {
	ebookKey: string
	data: EbookOutput
}

interface ParsedEbookMeta {
	version: number
	slug: string
	ebookKey: string
	htmlPath: string
	payload: Omit<EbookOutput, 'file'>
}

const memoryEbookCache = new Map<string, CachedEbookEntry>()
const inflightEbookLoads = new Map<string, Promise<EbookOutput>>()
const inflightRevalidations = new Map<string, Promise<EbookOutput | null>>()
const lastRevalidatedAt = new Map<string, number>()

function hashPathKey(value: string): string {
	let hash = 2166136261
	for (let i = 0; i < value.length; i++) {
		hash ^= value.charCodeAt(i)
		hash = Math.imul(hash, 16777619)
	}
	return (hash >>> 0).toString(36)
}

function getSafeSlug(slug: string) {
	return slug.replace(/[^a-zA-Z0-9._-]/g, '_') || 'book'
}

function getBaseEpubDir() {
	const baseDir = cacheDirectory ?? documentDirectory
	if (!baseDir) {
		throw new Error('Local file storage directory is unavailable')
	}
	return `${baseDir.replace(/\/$/, '')}/epubs`
}

function getEpubCachePaths(slug: string, versionKey?: string) {
	const dir = getBaseEpubDir()
	const safeSlug = getSafeSlug(slug)
	const suffix = versionKey ? `-${hashPathKey(versionKey)}` : ''
	return {
		dir,
		safeSlug,
		filePath: `${dir}/${safeSlug}${suffix}.epub`
	}
}

function getParsedCachePaths(slug: string, versionKey?: string) {
	const parsedDir = `${getBaseEpubDir()}/parsed`
	const safeSlug = getSafeSlug(slug)
	const suffix = versionKey ? `-${hashPathKey(versionKey)}` : ''
	return {
		parsedDir,
		safeSlug,
		metaPath: `${parsedDir}/${safeSlug}.meta.json`,
		htmlPath: `${parsedDir}/${safeSlug}${suffix}-v${PARSED_CACHE_VERSION}.html`
	}
}

function getFromMemoryCache(slug: string): CachedEbookEntry | null {
	const existing = memoryEbookCache.get(slug)
	if (!existing) return null
	memoryEbookCache.delete(slug)
	memoryEbookCache.set(slug, existing)
	return existing
}

function setMemoryCache(slug: string, entry: CachedEbookEntry) {
	if (memoryEbookCache.has(slug)) {
		memoryEbookCache.delete(slug)
	} else if (memoryEbookCache.size >= MAX_MEMORY_EBOOKS) {
		const oldestKey = memoryEbookCache.keys().next().value
		if (oldestKey !== undefined) {
			memoryEbookCache.delete(oldestKey)
		}
	}
	memoryEbookCache.set(slug, entry)
}

async function pruneOldFiles(
	dir: string,
	keepFilePath: string,
	matcher: (name: string) => boolean
) {
	try {
		const entries = await readDirectoryAsync(dir)
		const keepName = keepFilePath.split('/').pop()
		await Promise.all(
			entries
				.filter(name => name !== keepName && matcher(name))
				.map(name =>
					deleteAsync(`${dir}/${name}`, { idempotent: true }).catch(() => {})
				)
		)
	} catch {
		// Directory may not exist yet.
	}
}

async function pruneOldEpubVersions(
	dir: string,
	safeSlug: string,
	keepFilePath: string
) {
	await pruneOldFiles(
		dir,
		keepFilePath,
		name =>
			name.endsWith('.epub') &&
			(name === `${safeSlug}.epub` || name.startsWith(`${safeSlug}-`))
	)
}

async function readParsedCache(slug: string): Promise<CachedEbookEntry | null> {
	try {
		const { metaPath } = getParsedCachePaths(slug)
		const metaInfo = await getInfoAsync(metaPath)
		if (!metaInfo.exists) return null

		const rawMeta = await readAsStringAsync(metaPath, {
			encoding: EncodingType.UTF8
		})
		const meta = JSON.parse(rawMeta) as Partial<ParsedEbookMeta>
		if (
			meta.version !== PARSED_CACHE_VERSION ||
			meta.slug !== slug ||
			typeof meta.ebookKey !== 'string' ||
			typeof meta.htmlPath !== 'string' ||
			!meta.payload
		) {
			return null
		}

		const htmlInfo = await getInfoAsync(meta.htmlPath)
		if (!htmlInfo.exists || ('size' in htmlInfo && htmlInfo.size <= 0)) {
			return null
		}

		const file = await readAsStringAsync(meta.htmlPath, {
			encoding: EncodingType.UTF8
		})
		if (!file || file.trim().length === 0) return null

		return {
			ebookKey: meta.ebookKey,
			data: {
				...meta.payload,
				file
			}
		}
	} catch {
		return null
	}
}

async function writeParsedCache(
	slug: string,
	ebookKey: string,
	ebookData: EbookOutput
) {
	try {
		const { parsedDir, safeSlug, metaPath, htmlPath } = getParsedCachePaths(
			slug,
			ebookKey
		)
		const { file, ...payload } = ebookData
		await makeDirectoryAsync(parsedDir, { intermediates: true })
		await writeAsStringAsync(htmlPath, file, { encoding: EncodingType.UTF8 })
		const meta: ParsedEbookMeta = {
			version: PARSED_CACHE_VERSION,
			slug,
			ebookKey,
			htmlPath,
			payload
		}
		await writeAsStringAsync(metaPath, JSON.stringify(meta), {
			encoding: EncodingType.UTF8
		})
		await pruneOldFiles(
			parsedDir,
			htmlPath,
			name => name.endsWith('.html') && name.startsWith(`${safeSlug}-`)
		)
	} catch (error) {
		reportError(error, {
			scope: 'reader:cache-parsed-html',
			action: 'Cache parsed reader HTML locally',
			level: 'warning',
			extra: { slug }
		})
	}
}

async function buildEbookFromRemoteMetadata(
	slug: string,
	data: EbookOutput
): Promise<CachedEbookEntry> {
	const cleanPath = data.ebook?.split('?')[0]?.toLowerCase() ?? ''
	if (data.file && data.file.trim().length > 0 && cleanPath.endsWith('.json')) {
		const entry: CachedEbookEntry = {
			ebookKey: data.ebook || 'inline-json',
			data
		}
		await writeParsedCache(slug, entry.ebookKey, entry.data)
		return entry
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

	const result: EbookOutput = {
		...data,
		file: parsed.file,
		chapters: parsed.chapters
	}
	await writeParsedCache(slug, data.ebook, result)
	return {
		ebookKey: data.ebook,
		data: result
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

export async function hasLocalParsedEbook(slug: string): Promise<boolean> {
	if (!slug) return false
	if (getFromMemoryCache(slug)) return true
	try {
		const { metaPath } = getParsedCachePaths(slug)
		const info = await getInfoAsync(metaPath)
		return info.exists
	} catch {
		return false
	}
}

export async function loadEbookBySlug(slug: string): Promise<EbookOutput> {
	const memCached = getFromMemoryCache(slug)
	if (memCached) {
		return memCached.data
	}

	const existing = inflightEbookLoads.get(slug)
	if (existing) {
		return existing
	}

	const loadPromise = (async () => {
		const diskCached = await readParsedCache(slug)
		if (diskCached) {
			setMemoryCache(slug, diskCached)
			return diskCached.data
		}

		const { data } = await api.ebook.ebookBySlug(slug)
		const built = await buildEbookFromRemoteMetadata(slug, data)
		setMemoryCache(slug, built)
		lastRevalidatedAt.set(slug, Date.now())
		return built.data
	})().finally(() => {
		inflightEbookLoads.delete(slug)
	})

	inflightEbookLoads.set(slug, loadPromise)
	return loadPromise
}

export async function revalidateEbookIfChanged(
	slug: string
): Promise<EbookOutput | null> {
	if (!slug) return null
	const now = Date.now()
	const lastChecked = lastRevalidatedAt.get(slug)
	if (lastChecked && now - lastChecked < REVALIDATE_COOLDOWN_MS) {
		return null
	}

	const existing = inflightRevalidations.get(slug)
	if (existing) {
		return existing
	}

	const promise = (async () => {
		const cached =
			getFromMemoryCache(slug) ?? (await readParsedCache(slug))
		if (!cached) return null

		const { data: remote } = await api.ebook.ebookBySlug(slug)
		lastRevalidatedAt.set(slug, Date.now())

		const remoteKey = remote.ebook || 'inline-json'
		const sameKey = remoteKey === cached.ebookKey
		const sameTitle = remote.title === cached.data.title
		const samePicture = remote.picture === cached.data.picture
		if (sameKey && sameTitle && samePicture) {
			return null
		}

		const rebuilt = await buildEbookFromRemoteMetadata(slug, remote)
		setMemoryCache(slug, rebuilt)
		return rebuilt.data
	})()
		.catch(() => null)
		.finally(() => {
			inflightRevalidations.delete(slug)
		})

	inflightRevalidations.set(slug, promise)
	return promise
}

export async function prefetchEbook(
	queryClient: QueryClient,
	slug: string
): Promise<void> {
	if (!slug) return
	const existing = queryClient.getQueryData<EbookOutput>(
		QueryKeys.ebook.bySlug(slug)
	)
	if (existing) return
	try {
		await queryClient.fetchQuery({
			queryKey: QueryKeys.ebook.bySlug(slug),
			queryFn: () => loadEbookBySlug(slug),
			staleTime: 1000 * 60 * 30,
			gcTime: 1000 * 60 * 15
		})
	} catch {
		// Background prefetch must stay silent.
	}
}

/** Clears all in-memory and on-device cached EPUB files and parsed HTML. */
export async function clearAllCachedEbooks(): Promise<void> {
	memoryEbookCache.clear()
	inflightEbookLoads.clear()
	inflightRevalidations.clear()
	lastRevalidatedAt.clear()
	try {
		const dir = getBaseEpubDir()
		await deleteAsync(dir, { idempotent: true })
	} catch {
		// Ignore cleanup errors if directory does not exist.
	}
}
