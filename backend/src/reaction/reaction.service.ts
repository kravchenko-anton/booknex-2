import type { UpdateReaction } from './reaction.dto.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { HttpStatus, Injectable } from '@nestjs/common'
import type { CreateReaction } from '../shared/api-client/index.js'
import { globalErrors } from '../shared/errors.js'

@Injectable()
export class ReactionService {
	constructor(private readonly prisma: PrismaService) {}

	async create(userId: string, createReactionDto: CreateReaction) {
		// Find all reactions in the same xpath
		const reactionsInXpath = await this.prisma.reaction.findMany({
			where: {
				userId,
				xpath: createReactionDto.xpath,
				bookId: createReactionDto.bookId
			}
		})
		// Check if reaction already exists in the same offset range and not create inside already created reaction other reaction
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

		return this.prisma.reaction.create({
			data: {
				userId,
				...createReactionDto
			}
		})
	}

	async update(userId: string, updateReactionDto: UpdateReaction) {
		const reaction = await this.prisma.reaction.findUnique({
			where: { id: updateReactionDto.id }
		})
		if (!reaction) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}
		return this.prisma.reaction.update({
			where: {
				userId: userId,
				id: updateReactionDto.id
			},
			data: updateReactionDto
		})
	}

	async reactionByBook(booId: string, userId: string) {
		return this.prisma.reaction.findMany({
			where: {
				id: booId,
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
		const booIds = reactionsCount.map(reaction => reaction.bookId)
		const books = await this.prisma.book.findMany({
			where: {
				slug: {
					in: booIds
				},
				isPublic: true
			},
			select: {
				picture: true,
				title: true,
				slug: true,
				author: true
			}
		})
		return reactionsCount.map(reaction => {
			const book = books.find(book => book.slug === reaction.bookId)
			if (!book) return
			return {
				...book,
				count: reaction._count.id
			}
		})
	}

	async remove(id: string, userId: string) {
		const reactionById = await this.prisma.reaction.findUnique({
			where: { id }
		})
		if (!reactionById) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}
		return this.prisma.reaction.delete({
			where: {
				id,
				userId
			}
		})
	}
}
