import { HttpStatus, Injectable } from '@nestjs/common'
import { globalErrors } from '../shared/errors.js'
import { resolveBookId } from '../utils/helpers/resolve-book-id.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { ImpressionDto } from './impression.dto.js'

@Injectable()
export class ImpressionService {
	constructor(private readonly prisma: PrismaService) {}

	async create(userId: string, slug: string, dto: ImpressionDto) {
		const bookId = await resolveBookId(this.prisma, slug)
		const book = await this.prisma.book.findFirst({
			where: { id: bookId, isPublic: true },
			select: { id: true }
		})
		if (!book) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}

		return this.prisma.impression.upsert({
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
	}
}
