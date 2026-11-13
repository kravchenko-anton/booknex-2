import type { ShortBook } from '../book/book.dto.js'
import { returnBookObject } from '../book/return.book.object.js'
import { catalogSearchFields } from './catalog.fields.js'
import { CACHE_MANAGER } from '@nestjs/cache-manager'
import { Inject, Injectable } from '@nestjs/common'
import * as cacheManagerType from 'cache-manager'
import { RecommendationService } from '../recommendation/recommendation.service.js'
import { PrismaService } from '../utils/services/prisma.service.js'

@Injectable()
export class CatalogService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly recommendationService: RecommendationService,
		@Inject(CACHE_MANAGER) private cacheManager: cacheManagerType.Cache
	) {}

	search(query: string) {
		return this.prisma.book.findMany({
			where: catalogSearchFields(query),
			select: returnBookObject
		})
	}

	async featured(userId: string) {
		const alreadyUsedBookSlugs: string[] = []
		const pushBooks = (books: ShortBook[]) => {
			alreadyUsedBookSlugs.push(...books.map(book => book.slug))
			return books
		}
		const userSelectedGenres =
			await this.recommendationService.userSelectedGenresById(userId)

		const picksOfWeek =
			await this.picksOfTheWeek(alreadyUsedBookSlugs).then(pushBooks)
		const genres = await this.prisma.genre.findMany({})
		const bestSellingBooks =
			await this.bestSellersBooks(alreadyUsedBookSlugs).then(pushBooks)
		const newReleases =
			await this.newReleases(alreadyUsedBookSlugs).then(pushBooks)

		const booksBySelectedGenres = []
		for (const genre of userSelectedGenres) {
			const books = await this.prisma.book.findMany({
				take: 10,
				select: returnBookObject,
				where: {
					isPublic: true,
					genres: {
						some: {
							id: genre.id
						}
					},
					slug: {
						notIn: alreadyUsedBookSlugs
					}
				}
			})
			pushBooks(books)
			booksBySelectedGenres.push({
				genre,
				books
			})
		}

		return {
			picksOfWeek,
			genres,
			bestSellingBooks,
			newReleases,
			booksBySelectedGenres
		}
	}

	async picksOfTheWeek(skippedBookSlugs: string[] = []) {
		const picksOfTheWeek: ShortBook[] | undefined =
			await this.cacheManager.get('picksOfTheWeek')
		if (picksOfTheWeek) return picksOfTheWeek
		const picks = await this.prisma.book.findMany({
			take: 10,
			include: {
				author: {
					select: {
						id: true,
						name: true
					}
				}
			},
			where: {
				isPublic: true,
				slug: {
					notIn: skippedBookSlugs
				}
			}
		})
		const timeToSave = 60 * 60 * 24 * 7 // 1 week
		await this.cacheManager.set('picksOfTheWeek', picks, timeToSave)
		return picks
	}

	private bestSellersBooks(skippedBookSlugs: string[] = []) {
		return this.prisma.book.findMany({
			take: 10,
			where: {
				isPublic: true,
				slug: {
					notIn: skippedBookSlugs
				}
			},
			orderBy: {
				rating: 'desc'
			},
			include: {
				author: {
					select: {
						id: true,
						name: true
					}
				}
			}
		})
	}

	private newReleases(skippedBookSlugs: string[] = []) {
		return this.prisma.book.findMany({
			take: 10,
			include: {
				author: {
					select: {
						id: true,
						name: true
					}
				}
			},
			where: {
				isPublic: true,
				slug: {
					notIn: skippedBookSlugs
				}
			},
			orderBy: {
				createdAt: 'desc'
			}
		})
	}
}
