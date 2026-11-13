import { returnBookObject } from '../book/return.book.object.js'
import { ReturnGenreObject } from '../genre/return.genre.object.js'
import { returnUserObject } from './return.user.object.js'
import { Prisma } from '../generated/prisma/client.js'
import { validator } from '../utils/validation/validator.js'

const libraryBookVisibility = (userId: string): Prisma.BookWhereInput => ({
	OR: [{ isPublic: true }, { ownerId: userId }]
})

export const userLibraryFields = (userId: string) =>
	({
		where: { id: userId },
		select: validator<Prisma.UserSelect>()({
			readingBooks: {
				select: {
					...returnBookObject,
					readingHistory: {
						where: {
							userId
						},
						select: {
							id: true,
							scrollPosition: true,
							endProgress: true,
							endDate: true
						},
						orderBy: {
							endDate: 'desc'
						},
						take: 1
					}
				},
				where: libraryBookVisibility(userId)
			},
			finishedBooks: {
				select: returnBookObject,
				where: libraryBookVisibility(userId)
			},
			savedBooks: {
				select: returnBookObject,
				where: libraryBookVisibility(userId)
			}
		})
	}) as const

export const userCatalogFields = ({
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
		select: validator<Prisma.UserSelect>()({
			...returnUserObject,
			picture: true,
			socialId: true,
			role: true,
			createdAt: true,
			fullName: true,
			location: true,
			selectedGenres: {
				select: ReturnGenreObject
			},
			readingHistory: {
				orderBy: {
					endDate: 'asc'
				},
				select: {
					endDate: true,
					progressDelta: true,
					readingTimeMs: true,
					scrollPosition: true,
					startDate: true,
					book: {
						select: {
							pagesCount: true
						}
					}
				}
			},
			_count: {
				select: {
					savedBooks: true,
					finishedBooks: true,
					readingBooks: true
				}
			}
		}),

		...(page && {
			skip: page * perPage
		}),
		...(searchTerm && {
			where: {
				fullName: {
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

export const userFinishReadingBookFields = (slug: string) =>
	validator<Prisma.UserUpdateInput>()({
		readingBooks: {
			disconnect: {
				slug
			}
		},
		savedBooks: {
			disconnect: {
				slug
			}
		},
		finishedBooks: {
			connect: {
				slug
			}
		}
	})

export const userRemoveFromLibraryFields = (slug: string) =>
	validator<Prisma.UserUpdateInput>()({
		readingBooks: {
			disconnect: {
				slug
			}
		},
		savedBooks: {
			disconnect: {
				slug
			}
		},
		finishedBooks: {
			disconnect: {
				slug
			}
		}
	})

export const userStartReadingBookFields = (slug: string) =>
	validator<Prisma.UserUpdateInput>()({
		readingBooks: {
			connect: {
				slug
			}
		},
		savedBooks: {
			disconnect: {
				slug
			}
		},
		finishedBooks: {
			disconnect: {
				slug
			}
		}
	})

export const userToggleSaveFields = ({
	isSavedExist,
	slug
}: {
	isSavedExist: boolean
	slug: string
}) =>
	validator<Prisma.UserUpdateInput>()({
		savedBooks: {
			[isSavedExist ? 'disconnect' : 'connect']: {
				slug
			}
		},
		...(!isSavedExist && {
			readingBooks: {
				disconnect: {
					slug
				}
			},
			finishedBooks: {
				disconnect: {
					slug
				}
			}
		})
	})
