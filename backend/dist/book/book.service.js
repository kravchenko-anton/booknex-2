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
import { slugify } from '../shared/helpers/slugify.js';
import { checkHtmlValid } from '../shared/utils/html-validation.js';
import { StorageService } from '../storage/storage.service.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import { bookCatalogFields, bookCreateFields, infoBySlug, infoBySlugAdminFields } from './book.fields.js';
import { returnBookObject } from './return.book.object.js';
import { statisticReduce } from '../utils/services/statisticReduce.service.js';
import { useEbookCalculation } from './helpers/get-ebook.js';
let BookService = class BookService {
    prisma;
    storageService;
    constructor(prisma, storageService) {
        this.prisma = prisma;
        this.storageService = storageService;
    }
    async infoBySlug(slug) {
        const book = await this.prisma.book.findUnique({
            where: { slug, isPublic: true },
            select: infoBySlug
        });
        if (!book)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        return {
            ...book,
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
        };
    }
    async infoBySlugAdmin(id) {
        const book = await this.prisma.book.findUnique({
            where: { id },
            select: infoBySlugAdminFields(id)
        });
        if (!book)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        const { readingHistory = [], ...rest } = book;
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
        };
    }
    async catalog(searchTerm, page) {
        const perPage = 20;
        const count = await this.prisma.book.count();
        return {
            data: await this.prisma.book.findMany(bookCatalogFields({ page, perPage, searchTerm })),
            canLoadMore: page < Math.floor(count / perPage),
            totalPages: Math.floor(count / perPage)
        };
    }
    async create(dto) {
        const { genreIds, mainGenreId } = await this.getGenres(dto.genres);
        const { readingTime, uploadedEbook, pagesCount, chaptersCount } = useEbookCalculation(dto.ebook);
        const { isValid, messages } = await checkHtmlValid(uploadedEbook
            .map(book => book.chapters.map(chapter => `${chapter.text}`.trim()).join(''))
            .join(''));
        console.log('isValid', isValid);
        if (!isValid)
            throw serverError(HttpStatus.BAD_REQUEST, messages);
        const { name: ebookName } = await this.storageService.upload({
            folder: 'ebooks',
            file: Buffer.from(JSON.stringify(uploadedEbook)),
            fileName: dto.title + '.json'
        });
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
        });
    }
    async remove(slug) {
        await this.prisma.book.delete({ where: { slug } });
    }
    async update(slug, dto) {
        const book = await this.prisma.book.findUnique({
            where: { slug },
            select: {
                id: true,
                title: true,
                ebook: true
            }
        });
        if (!book)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        const { genres, title, ebook, authorId, ...rest } = dto;
        let updateData = {
            ...rest
        };
        if (ebook) {
            const { uploadedEbook, readingTime, pagesCount, chaptersCount } = useEbookCalculation(ebook);
            const { isValid, messages } = await checkHtmlValid(uploadedEbook
                .map(book => book.chapters.map(chapter => `${chapter.text}`.trim()).join(''))
                .join(''));
            if (!isValid)
                throw serverError(HttpStatus.BAD_REQUEST, messages);
            const { name: ebookName } = await this.storageService.upload({
                folder: 'ebooks',
                file: Buffer.from(JSON.stringify(uploadedEbook)),
                fileName: `${book.title}.json`
            });
            updateData = {
                ...updateData,
                ebook: ebookName,
                readingTime,
                pagesCount,
                chapters: chaptersCount
            };
        }
        if (genres) {
            const { genreIds, mainGenreId } = await this.getGenres(genres);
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
            };
        }
        if (title) {
            updateData = {
                ...updateData,
                slug: slugify(title)
            };
        }
        if (authorId) {
            const author = await this.prisma.author.findUnique({
                where: { id: authorId }
            });
            if (!author)
                throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
            updateData = {
                ...updateData,
                author: {
                    connect: {
                        id: authorId
                    }
                }
            };
        }
        await this.prisma.book.update({
            where: { id: book.id },
            data: updateData
        });
    }
    async getGenres(genres) {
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
        });
        if (genres.length < 2 || !mainGenre)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        return {
            mainGenreId: mainGenre.id,
            genreIds: genres.map(({ id }) => ({ id }))
        };
    }
};
BookService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        StorageService])
], BookService);
export { BookService };
//# sourceMappingURL=book.service.js.map