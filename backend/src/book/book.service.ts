import { HttpStatus, Injectable, Optional } from '@nestjs/common'
import { PosthogService } from '../posthog/posthog.service.js'
import { adminErrors, globalErrors } from '../shared/errors.js'
import { slugify } from '../shared/helpers/slugify.js'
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
import { extractEpubMetadata } from './helpers/extract-epub-metadata.js'

const PERSONAL_GENRE = 'Personal'
const FALLBACK_AUTHOR = 'Unknown author'
const FALLBACK_TITLE = 'Untitled book'

@Injectable()
export class BookService {
	constructor(
		private readonly prisma: PrismaService,
		private storageService: StorageService,
		@Optional() private readonly posthog?: PosthogService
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
			this.posthog?.capture({
				event: 'book_upload_rejected',
				properties: {
					reason: 'invalid_epub_file',
					mimetype: file.mimetype,
					file_size_bytes: file.size ?? file.buffer?.length ?? 0
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile)
		}

		let metadata: Awaited<ReturnType<typeof extractEpubMetadata>>
		try {
			metadata = await extractEpubMetadata(file.buffer)
		} catch (error) {
			this.posthog?.capture({
				event: 'book_upload_rejected',
				properties: {
					reason: 'metadata_parse_failed',
					mimetype: file.mimetype,
					file_size_bytes: file.size ?? file.buffer.length,
					error_message:
						error instanceof Error ? error.message : String(error)
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile)
		}

		if (!metadata.chaptersCount) {
			this.posthog?.capture({
				event: 'book_upload_rejected',
				properties: {
					reason: 'empty_chapters',
					file_size_bytes: file.size ?? file.buffer.length
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile)
		}

		const title = this.normalizeTitle(
			metadata.title ||
				file.originalname?.replace(/\.epub$/i, '') ||
				FALLBACK_TITLE
		)
		const authorName = metadata.creator?.trim() || FALLBACK_AUTHOR
		const description =
			metadata.description?.trim() || `Personal upload: ${title}`
		const slug = await this.uniqueSlug(title)

		const coverBuffer =
			metadata.coverBuffer ?? (await this.createFallbackCoverBuffer())
		const { name: picture } = await this.storageService.upload({
			folder: 'booksCovers',
			file: coverBuffer,
			fileName: `${slug}-cover.jpg`
		})

		const { name: ebookName } = await this.storageService.upload({
			folder: 'ebooks',
			file: file.buffer,
			fileName: `${slug}.epub`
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

		const book = await this.prisma.book.create({
			data: {
				title,
				slug,
				description,
				picture,
				ebook: ebookName,
				rating: 0,
				keyPoints: '',
				readingTime: metadata.readingTime,
				pagesCount: metadata.pagesCount,
				chapters: metadata.chaptersCount,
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
				title: true,
				owner: {
					select: {
						email: true
					}
				}
			}
		})

		const ownerEmail = book.owner?.email
		if (ownerEmail) {
			this.posthog?.setPersonProperties(ownerEmail, {
				has_uploaded_books: true,
				last_uploaded_book_slug: book.slug,
				last_uploaded_book_title: book.title
			})
		}
		this.posthog?.capture({
			distinctId: ownerEmail,
			event: 'book_uploaded_server',
			properties: {
				book_slug: book.slug,
				book_title: book.title,
				chapters_count: metadata.chaptersCount,
				pages_count: metadata.pagesCount,
				reading_time_minutes: metadata.readingTime,
				file_size_bytes: file.size ?? file.buffer.length,
				book_source: 'user_upload'
			}
		})

		return {
			slug: book.slug,
			title: book.title
		}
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

	private createFallbackCoverBuffer() {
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

		await this.prisma.book.create({
			data: bookCreateFields({
				dto,
				genreIds,
				mainGenreId,
				ebookName: dto.ebook,
				readingTime: dto.readingTime ?? 0,
				chaptersCount: dto.chapters ?? 0,
				pagesCount: dto.pagesCount ?? 0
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
			updateData = {
				...updateData,
				ebook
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
