var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { HttpStatus, Injectable } from '@nestjs/common';
import { globalErrors } from '../shared/errors.js';
import { resolveBookId } from '../utils/helpers/resolve-book-id.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
let ImpressionService = class ImpressionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, slug, dto) {
        const bookId = await resolveBookId(this.prisma, slug);
        const book = await this.prisma.book.findFirst({
            where: { id: bookId, isPublic: true },
            select: { id: true }
        });
        if (!book) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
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
        });
    }
};
ImpressionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ImpressionService);
export { ImpressionService };
//# sourceMappingURL=impression.service.js.map