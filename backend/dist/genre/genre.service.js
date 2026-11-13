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
import { returnBookObject } from '../book/return.book.object.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import { ReturnGenreObject } from './return.genre.object.js';
let GenreService = class GenreService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    catalog() {
        return this.prisma.genre.findMany({
            select: ReturnGenreObject
        });
    }
    async byId(genreId) {
        const genre = await this.prisma.genre.findUnique({
            where: {
                id: genreId
            },
            select: {
                ...ReturnGenreObject,
                books: {
                    select: returnBookObject,
                    where: {
                        isPublic: true
                    }
                }
            }
        });
        if (!genre)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        return genre;
    }
};
GenreService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], GenreService);
export { GenreService };
//# sourceMappingURL=genre.service.js.map