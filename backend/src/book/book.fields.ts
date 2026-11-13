import { ReturnGenreObject } from '../genre/return.genre.object.js'
import { Prisma } from '../generated/prisma/client.js'
import { validator } from '../utils/validation/validator.js'
import { slugify } from '../shared/helpers/slugify.js'

export const infoBySlug = validator<Prisma.BookSelect>()({
	title: true,
	slug: true,
	isPublic: true,
	id: true,
	chapters: true,
	picture: true,
	author: {
		select: {
			id: true,
			name: true
		}
	},
	description: true,
	readingTime: true,
	rating: true,
	genres: { select: ReturnGenreObject }
})
export const infoBySlugAdminFields: (bookId: string) => Prisma.BookSelect = (
	bookId: string
) =>
	validator<Prisma.BookSelect>()({
		id: true,
		chapters: true,
		title: true,
		picture: true,
		recommendable: true,
		author: true,
		slug: true,
		createdAt: true,
		updatedAt: true,
		rating: true,
		pagesCount: true,
		readingTime: true,
		genres: {
			select: ReturnGenreObject
		},
		ebook: true,
		description: true,
		isPublic: true,
		_count: {
			select: {
				finishedBy: true,
				readingBy: true,
				savedBy: true
			}
		},

		readingHistory: {
			where: {
				bookId: bookId
			},
			orderBy: {
				endDate: 'asc'
			},
			select: {
				endDate: true,
				progressDelta: true,
				readingTimeMs: true,
				scrollPosition: true,
				startDate: true
			}
		}
	})

export const bookCatalogFields = ({
	page,
	perPage,
	searchTerm
}: {
	page: number
	perPage: number
	searchTerm: string
}) =>
	({
		take: perPage,
		select: validator<Prisma.BookSelect>()({
			author: true,
			chapters: true,
			title: true,
			slug: true,
			picture: true,
			id: true,
			genres: { select: ReturnGenreObject },
			readingTime: true,
			rating: true,
			isPublic: true,
			description: true,
			mainGenre: {
				select: ReturnGenreObject
			}
		}),
		orderBy: {
			isPublic: 'asc'
		},
		...(page && {
			skip: page * perPage
		}),
		...(searchTerm && {
			where: {
				title: {
					contains: searchTerm
				}
			},
			...(searchTerm && {
				where: {
					id: searchTerm
				}
			})
		})
	}) as const

export const bookCreateFields = ({
	dto,
	genreIds,
	mainGenreId,
	ebookName,
	readingTime,
	chaptersCount,
	pagesCount
}: {
	dto: {
		keyPoints: string
		title: string
		picture: string
		rating: number
		description: string
		slug: string
		authorId: string
	}
	genreIds: { id: string }[]
	mainGenreId: string
	ebookName: string
	readingTime: number
	chaptersCount: number
	pagesCount: number
}) =>
	validator<Prisma.BookCreateInput>()({
		pagesCount: pagesCount,
		slug: dto.slug || slugify(dto.title),
		chapters: chaptersCount,
		title: dto.title,
		picture: dto.picture,
		rating: dto.rating,
		readingTime: readingTime,
		description: dto.description,
		ebook: ebookName,
		author: {
			connect: {
				id: dto.authorId
			}
		},
		keyPoints: dto.keyPoints,
		genres: {
			connect: genreIds
		},
		mainGenre: {
			connect: {
				id: mainGenreId
			}
		}
	})
