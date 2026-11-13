import { HttpStatus, Injectable, Optional } from '@nestjs/common'
import { PosthogService } from '../posthog/posthog.service.js'
import { globalErrors } from '../shared/errors.js'
import { resolveBookId } from '../utils/helpers/resolve-book-id.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { ImpressionDto } from './impression.dto.js'

@Injectable()
export class ImpressionService {
	constructor(
		private readonly prisma: PrismaService,
		@Optional() private readonly posthog?: PosthogService
	) {}

	async create(userId: string, slug: string, dto: ImpressionDto) {
		const bookId = await resolveBookId(this.prisma, slug)
		const book = await this.prisma.book.findFirst({
			where: { id: bookId, isPublic: true },
			select: { id: true, title: true }
		})
		if (!book) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}

		const impression = await this.prisma.impression.upsert({
			where: {
				userId_bookId: {
					userId,
					bookId
				}
			},
			create: {
				userId,
				bookId,
				rating: dto.rating,
				tags: dto.tags ?? [],
				comment: dto.comment
			},
			update: {
				rating: dto.rating,
				tags: dto.tags ?? [],
				comment: dto.comment
			}
		})

		this.posthog?.capture({
			event: 'book_impression_submitted_server',
			properties: {
				book_slug: slug,
				book_title: book.title,
				rating: dto.rating,
				tags: dto.tags ?? [],
				has_comment: Boolean(dto.comment?.trim())
			}
		})

		return impression
	}
}
