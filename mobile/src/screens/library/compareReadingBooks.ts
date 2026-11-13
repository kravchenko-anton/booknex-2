import type { UserLibraryOutputReadingBooksInner } from '@/shared/api-client'

type LocalHistory = {
	bookSlug: string
	scrollPosition: number
	endProgress: number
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
		const local = history.find(item => item.bookSlug === slug)
		const server = book.readingHistory
		const { readingHistory: _history, rating: _rating, ...rest } = book
		return {
			...rest,
			slug,
			scrollPosition: local?.scrollPosition ?? server?.scrollPosition ?? 0,
			progress: local?.endProgress ?? server?.progress ?? 0
		}
	})
}
