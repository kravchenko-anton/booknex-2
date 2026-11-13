import type { UpdateReaction } from './reaction.dto.js'
import { serverError } from '../utils/helpers/server-error.js'
import { resolveBookId } from '../utils/helpers/resolve-book-id.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { HttpStatus, Injectable, Optional } from '@nestjs/common'
import { PosthogService } from '../posthog/posthog.service.js'
import type { CreateReaction } from '../shared/api-client/index.js'
import { globalErrors } from '../shared/errors.js'

@Injectable()
export class ReactionService {
	constructor(
		private readonly prisma: PrismaService,
		@Optional() private readonly posthog?: PosthogService
	) {}

	async create(userId: string, createReactionDto: CreateReaction) {
		const bookId = await resolveBookId(this.prisma, createReactionDto.bookId)
		const reactionsInXpath = await this.prisma.reaction.findMany({
			where: {
				userId,
				xpath: createReactionDto.xpath,
				bookId
			}
		})
		for (const reaction of reactionsInXpath) {
			if (
				(reaction.startOffset <= createReactionDto.startOffset &&
					reaction.endOffset >= createReactionDto.startOffset) ||
				(reaction.startOffset <= createReactionDto.endOffset &&
					reaction.endOffset >= createReactionDto.endOffset)
			) {
				throw serverError(
					HttpStatus.BAD_REQUEST,
					globalErrors.reactionAlreadyExist
				)
			}
		}

		const created = await this.prisma.reaction.create({
			data: {
				userId,
				...createReactionDto,
				bookId
			}
		})

		this.posthog?.capture({
			event: 'reaction_created_server',
			properties: {
				book_id: bookId,
				reaction_type: createReactionDto.type,
				has_note: Boolean(createReactionDto.description?.trim()),
				text_length: createReactionDto.text.length
			}
		})

		return created
	}

	async update(userId: string, updateReactionDto: UpdateReaction) {
		const reaction = await this.prisma.reaction.findUnique({
			where: { id: updateReactionDto.id }
		})
		if (!reaction) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}
		const updated = await this.prisma.reaction.update({
			where: {
				userId: userId,
				id: updateReactionDto.id
			},
			data: updateReactionDto
		})

		this.posthog?.capture({
			event: 'reaction_updated_server',
			properties: {
				reaction_id: updateReactionDto.id,
				book_id: updated.bookId,
				reaction_type: updated.type,
				has_note: Boolean(updated.description?.trim())
			}
		})

		return updated
	}

	async reactionByBook(slugOrId: string, userId: string) {
		const bookId = await resolveBookId(this.prisma, slugOrId)
		return this.prisma.reaction.findMany({
			where: {
				bookId,
				userId,
				book: {
					isPublic: true
				}
			},
			select: {
				id: true,
				text: true,
				createdAt: true,
				endOffset: true,
				startOffset: true,
				xpath: true,
				type: true
			}
		})
	}

	async reactionList(userId: string) {
		const reactionsCount = await this.prisma.reaction.groupBy({
			by: ['bookId'],
			_count: {
				id: true
			},
			orderBy: {
				_count: {
					id: 'desc'
				}
			},
			where: {
				userId,
				book: {
					isPublic: true
				}
			}
		})
		const bookIds = reactionsCount.map(reaction => reaction.bookId)
		const books = await this.prisma.book.findMany({
			where: {
				id: {
					in: bookIds
				},
				isPublic: true
			},
			select: {
				id: true,
				picture: true,
				title: true,
				slug: true,
				author: {
					select: {
						name: true
					}
				}
			}
		})
		return reactionsCount
			.map(reaction => {
				const book = books.find(item => item.id === reaction.bookId)
				if (!book) return null
				return {
					picture: book.picture,
					title: book.title,
					slug: book.slug,
					author: book.author.name,
					count: reaction._count.id
				}
			})
			.filter(Boolean)
	}

	async remove(id: string, userId: string) {
		const reactionById = await this.prisma.reaction.findUnique({
			where: { id }
		})
		if (!reactionById) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}
		const deleted = await this.prisma.reaction.delete({
			where: {
				id,
				userId
			}
		})

		this.posthog?.capture({
			event: 'reaction_deleted_server',
			properties: {
				reaction_id: id,
				book_id: deleted.bookId,
				reaction_type: deleted.type
			}
		})

		return deleted
	}
}
