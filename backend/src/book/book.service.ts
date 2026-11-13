import { HttpStatus, Injectable } from '@nestjs/common'
import { adminErrors, globalErrors } from '../shared/errors.js'
import { slugify } from '../shared/helpers/slugify.js'
import { checkHtmlValid } from '../shared/utils/html-validation.js'
import { getEbook } from '../parser/helpers/unfold-ebook.js'
import { StorageService } from '../storage/storage.service.js'
import type { UploadedFile } from '../types/uploaded-file.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { Book, CreateBookDto, UpdateBookDto } from './book.dto.js'
import type { UpdateBookDtoExtended } from './book.types.js'
import sharp from 'sharp'

import {
	bookCatalogFields,
	bookCreateFields,
	infoBySlug,
	infoBySlugAdminFields
} from './book.fields.js'
import { returnBookObject } from './return.book.object.js'
import { statisticReduce } from '../utils/services/statisticReduce.service.js'
import { useEbookCalculation } from './helpers/get-ebook.js'
import { rewriteChapterImages } from './helpers/rewrite-chapter-images.js'

const PERSONAL_GENRE = 'Personal'
const FALLBACK_AUTHOR = 'Unknown author'
const FALLBACK_TITLE = 'Untitled book'

@Injectable()
export class BookService {
	constructor(
		private readonly prisma: PrismaService,
		private storageService: StorageService
	) {}

	async infoBySlug(slug: string, userId?: string | null) {
		const book = await this.prisma.book.findFirst({
			where: {
				slug,
				OR: [
					{ isPublic: true },
					...(userId ? [{ ownerId: userId }] : [])
				]
			},
			select: {
				...infoBySlug,
				ownerId: true
			}
		})
		if (!book)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)

		const { ownerId: _ownerId, ...publicBook } = book

		return {
			...publicBook,
			fromSameAuthor: await this.prisma.book.findMany({
				where: {
					isPublic: true,
					author: {
						id: book.author.id
					},
					id: {
						not: book.id
					}
				},
				select: returnBookObject
			})
		}
	}

	async uploadEpub(userId: string, file: UploadedFile) {
		const isEpub =
			file.mimetype === 'application/epub+zip' ||
			file.originalname?.toLowerCase().endsWith('.epub')
		if (!file.buffer || !isEpub) {
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile)
		}

		const unfolded = await getEbook(file.buffer)
		if (!unfolded.chapters?.length) {
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile)
		}

		const chaptersWithImages = (
			await rewriteChapterImages(
				unfolded.chapters,
				unfolded.images || [],
				this.storageService
			)
		).map((chapter, index) => ({
			...chapter,
			name:
				chapter.name && chapter.name !== 'undefined'
					? chapter.name
					: `Chapter ${index + 1}`
		}))

		const title = this.normalizeTitle(
			unfolded.metadata?.title ||
				file.originalname?.replace(/\.epub$/i, '') ||
				FALLBACK_TITLE
		)
		const authorName =
			unfolded.metadata?.creator?.trim() || FALLBACK_AUTHOR
		const description =
			unfolded.metadata?.description?.trim() ||
			`Personal upload: ${title}`

		const coverBuffer = await this.resolveCoverBuffer(
			unfolded.images || [],
			unfolded.metadata?.cover
		)
		const { name: picture } = await this.storageService.upload({
			folder: 'booksCovers',
			file: coverBuffer,
			fileName: `${title}-cover.jpg`
		})

		const ebookPayload = [
			{
				id: '1',
				title,
				chapters: chaptersWithImages
			}
		]
		const { uploadedEbook, readingTime, pagesCount, chaptersCount } =
			useEbookCalculation(ebookPayload)

		const { name: ebookName } = await this.storageService.upload({
			folder: 'ebooks',
			file: Buffer.from(JSON.stringify(uploadedEbook)),
			fileName: `${title}.json`
		})

		const author = await this.prisma.author.upsert({
			where: { name: authorName },
			create: {
				name: authorName,
				description: `Author of personal uploads.`,
				picture
			},
			update: {},
			select: { id: true }
		})

		const genre = await this.prisma.genre.upsert({
			where: { name: PERSONAL_GENRE },
			create: {
				name: PERSONAL_GENRE,
				icon: 'book',
				emoji: '📖'
			},
			update: {},
			select: { id: true }
		})

		const slug = await this.uniqueSlug(title)

		const book = await this.prisma.book.create({
			data: {
				title,
				slug,
				description,
				picture,
				ebook: ebookName,
				rating: 0,
				keyPoints: '',
				readingTime,
				pagesCount,
				chapters: chaptersCount,
				isPublic: false,
				recommendable: false,
				author: { connect: { id: author.id } },
				mainGenre: { connect: { id: genre.id } },
				genres: { connect: [{ id: genre.id }] },
				owner: { connect: { id: userId } },
				readingBy: { connect: [{ id: userId }] }
			},
			select: {
				slug: true,
				title: true
			}
		})

		return book
	}

	private normalizeTitle(raw: string) {
		let title = raw.replace(/\.epub$/gi, '').trim() || FALLBACK_TITLE
		if (title.length < 3) title = `${title} book`.trim()
		if (title.length > 100) title = title.slice(0, 100).trim()
		return title
	}

	private async uniqueSlug(title: string) {
		const base = slugify(title) || 'book'
		let slug = base
		let suffix = 2
		while (
			await this.prisma.book.findUnique({
				where: { slug },
				select: { id: true }
			})
		) {
			slug = `${base}-${suffix++}`
		}
		return slug
	}

	private async resolveCoverBuffer(
		images: Array<{ id: string; href: string; mimeType: string; data: string }>,
		coverId?: string
	) {
		const cover =
			(coverId && images.find(image => image.id === coverId)) ||
			images.find(image => image.id.toLowerCase().includes('cover')) ||
			images[0]
		if (cover?.data) {
			return Buffer.from(cover.data, 'base64')
		}
		return sharp({
			create: {
				width: 800,
				height: 1200,
				channels: 3,
				background: { r: 45, g: 46, b: 48 }
			}
		})
			.jpeg()
			.toBuffer()
	}

	async infoBySlugAdmin(id: string) {
		const book = await this.prisma.book.findUnique({
			where: { id },
			select: infoBySlugAdminFields(id)
		})
		if (!book)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const { readingHistory = [], ...rest } = book

		return {
			...rest,
			statistics: statisticReduce({
				statistics: readingHistory.map(statistics => ({
					...statistics,
					pagesCount: book.pagesCount
				})),
				initialDate: book.createdAt,
				nowDate: true
			})
		}
	}

	async catalog(searchTerm: string, page: number) {
		const perPage = 20
		const count = await this.prisma.book.count()
		return {
			data: await this.prisma.book.findMany(
				bookCatalogFields({ page, perPage, searchTerm })
			),
			canLoadMore: page < Math.floor(count / perPage),
			totalPages: Math.floor(count / perPage)
		}
	}

	async create(dto: CreateBookDto) {
		const { genreIds, mainGenreId } = await this.getGenres(dto.genres)
		const { readingTime, uploadedEbook, pagesCount, chaptersCount } =
			useEbookCalculation(dto.ebook)

		const { isValid, messages } = await checkHtmlValid(
			uploadedEbook
				.map(book =>
					book.chapters.map(chapter => `${chapter.text}`.trim()).join('')
				)
				.join('')
		)
		console.log('isValid', isValid)
		if (!isValid) throw serverError(HttpStatus.BAD_REQUEST, messages)

		const { name: ebookName } = await this.storageService.upload({
			folder: 'ebooks',
			file: Buffer.from(JSON.stringify(uploadedEbook)),
			fileName: dto.title + '.json'
		})

		await this.prisma.book.create({
			data: bookCreateFields({
				dto,
				genreIds,
				mainGenreId,
				ebookName,
				readingTime,
				chaptersCount,
				pagesCount
			})
		})
	}

	async remove(slug: string) {
		//TODO: сделать так, чтобы при удалении книги удалялись все статистики по ней
		await this.prisma.book.delete({ where: { slug } })
	}

	//TODO: переделать обновление  с такого на более лучшее
	async update(slug: string, dto: UpdateBookDto) {
		const book = await this.prisma.book.findUnique({
			where: { slug },
			select: {
				id: true,
				title: true,
				ebook: true
			}
		})
		if (!book)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const { genres, title, ebook, authorId, ...rest } = dto

		let updateData: UpdateBookDtoExtended = {
			...rest
		}

		if (ebook) {
			const { uploadedEbook, readingTime, pagesCount, chaptersCount } =
				useEbookCalculation(ebook)
			const { isValid, messages } = await checkHtmlValid(
				uploadedEbook
					.map(book =>
						book.chapters.map(chapter => `${chapter.text}`.trim()).join('')
					)
					.join('')
			)
			if (!isValid) throw serverError(HttpStatus.BAD_REQUEST, messages)

			const { name: ebookName } = await this.storageService.upload({
				folder: 'ebooks',
				file: Buffer.from(JSON.stringify(uploadedEbook)),
				fileName: `${book.title}.json`
			})

			updateData = {
				...updateData,
				ebook: ebookName,
				readingTime,
				pagesCount,
				chapters: chaptersCount
			}
		}

		if (genres) {
			const { genreIds, mainGenreId } = await this.getGenres(genres)
			updateData = {
				...updateData,
				genres: {
					set: genreIds
				},
				mainGenre: {
					connect: {
						id: mainGenreId
					}
				}
			}
		}
		if (title) {
			updateData = {
				...updateData,
				slug: slugify(title)
			}
		}
		if (authorId) {
			const author = await this.prisma.author.findUnique({
				where: { id: authorId }
			})
			if (!author)
				throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
			updateData = {
				...updateData,
				author: {
					connect: {
						id: authorId
					}
				}
			}
		}

		await this.prisma.book.update({
			where: { id: book.id },
			data: updateData
		})
	}

	async getGenres(genres: Book['genres']) {
		const mainGenre = await this.prisma.genre.findFirst({
			where: {
				id: {
					in: genres.map(genre => genre.id)
				}
			},
			select: {
				id: true
			},
			orderBy: {
				mainBooks: {
					_count: 'asc'
				}
			}
		})
		if (genres.length < 2 || !mainGenre)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		return {
			mainGenreId: mainGenre.id,
			genreIds: genres.map(({ id }) => ({ id }))
		}
	}
}
