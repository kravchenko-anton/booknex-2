import type { UserLibraryOutputReadingBooksInner } from '@/shared/api-client'

type LocalHistory = {
	bookSlug: string
	scrollPosition: number
	endProgress: number
	endDate?: string
}

type ServerReadingHistory = {
	progress?: number
	scrollPosition?: number
	endDate?: string | Date | null
} | null

function toTimestamp(value?: string | Date | null) {
	if (!value) return -1
	const ms = value instanceof Date ? value.getTime() : Date.parse(value)
	return Number.isFinite(ms) ? ms : -1
}

function clampProgress(value?: number) {
	if (typeof value !== 'number' || !Number.isFinite(value)) return 0
	return Math.min(100, Math.max(0, value))
}

function findLatestLocalSession(history: LocalHistory[], slug: string) {
	let latest: LocalHistory | undefined
	let latestTimestamp = -1

	for (const item of history) {
		if (item.bookSlug !== slug) continue
		const timestamp = toTimestamp(item.endDate)
		if (!latest || timestamp >= latestTimestamp) {
			latest = item
			if (timestamp >= 0) latestTimestamp = timestamp
		}
	}

	return { latest, latestTimestamp }
}

export type CompareReadingBooksType = Omit<
	UserLibraryOutputReadingBooksInner,
	'readingHistory' | 'rating'
> & {
	slug: string
	scrollPosition: number
	progress: number
}

export function compareReadingBooks(
	books: UserLibraryOutputReadingBooksInner[],
	history: LocalHistory[]
): CompareReadingBooksType[] {
	return books.map(book => {
		const slug =
			'slug' in book && typeof book.slug === 'string' ? book.slug : book.id
		const { latest: local, latestTimestamp: localTs } = findLatestLocalSession(
			history,
			slug
		)
		const server = book.readingHistory as ServerReadingHistory
		const serverTs = toTimestamp(server?.endDate)
		const useServer = Boolean(
			server && (!local || (serverTs > 0 && localTs > 0 && serverTs > localTs))
		)
		const rawScrollPosition = useServer
			? (server?.scrollPosition ?? 0)
			: (local?.scrollPosition ?? server?.scrollPosition ?? 0)
		const rawProgress = useServer
			? (server?.progress ?? 0)
			: (local?.endProgress ?? server?.progress ?? 0)
		const { readingHistory: _history, rating: _rating, ...rest } = book
		return {
			...rest,
			slug,
			scrollPosition: Math.max(
				0,
				Number.isFinite(rawScrollPosition) ? rawScrollPosition : 0
			),
			progress: clampProgress(rawProgress)
		}
	})
}
