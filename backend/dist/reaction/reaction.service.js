var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import { HttpStatus, Injectable } from '@nestjs/common';
import { globalErrors } from '../shared/errors.js';
let ReactionService = class ReactionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createReactionDto) {
        const reactionsInXpath = await this.prisma.reaction.findMany({
            where: {
                userId,
                xpath: createReactionDto.xpath,
                bookId: createReactionDto.bookId
            }
        });
        for (const reaction of reactionsInXpath) {
            if ((reaction.startOffset <= createReactionDto.startOffset &&
                reaction.endOffset >= createReactionDto.startOffset) ||
                (reaction.startOffset <= createReactionDto.endOffset &&
                    reaction.endOffset >= createReactionDto.endOffset)) {
                throw serverError(HttpStatus.BAD_REQUEST, globalErrors.reactionAlreadyExist);
            }
        }
        return this.prisma.reaction.create({
            data: {
                userId,
                ...createReactionDto
            }
        });
    }
    async update(userId, updateReactionDto) {
        const reaction = await this.prisma.reaction.findUnique({
            where: { id: updateReactionDto.id }
        });
        if (!reaction) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        }
        return this.prisma.reaction.update({
            where: {
                userId: userId,
                id: updateReactionDto.id
            },
            data: updateReactionDto
        });
    }
    async reactionByBook(booId, userId) {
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
        });
    }
    async reactionList(userId) {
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
        });
        const booIds = reactionsCount.map(reaction => reaction.bookId);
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
        });
        return reactionsCount.map(reaction => {
            const book = books.find(book => book.slug === reaction.bookId);
            if (!book)
                return;
            return {
                ...book,
                count: reaction._count.id
            };
        });
    }
    async remove(id, userId) {
        const reactionById = await this.prisma.reaction.findUnique({
            where: { id }
        });
        if (!reactionById) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        }
        return this.prisma.reaction.delete({
            where: {
                id,
                userId
            }
        });
    }
};
ReactionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ReactionService);
export { ReactionService };
//# sourceMappingURL=reaction.service.js.map