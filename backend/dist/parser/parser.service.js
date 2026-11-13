var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { bookTemplateByIdFields, parserCatalogFields } from './parser.fields.js';
import { HttpStatus, Injectable } from '@nestjs/common';
import { adminErrors } from '../shared/errors.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import { parseBookTable, parseCurrentBook, useParser } from './helpers/parse-ebook.js';
import { getEbook } from './helpers/unfold-ebook.js';
let ParserService = class ParserService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async catalog(searchTerm, page) {
        const perPage = 20;
        return {
            data: await this.prisma.bookTemplate.findMany(parserCatalogFields({
                page,
                perPage,
                searchTerm
            })),
            canLoadMore: page < Math.floor((await this.prisma.bookTemplate.count()) / perPage),
            totalPages: Math.floor((await this.prisma.bookTemplate.count()) / perPage)
        };
    }
    async remove(id) {
        return this.prisma.bookTemplate.delete({
            where: {
                id
            }
        });
    }
    async unfold(file) {
        if (!file.buffer && file.mimetype !== 'application/epub+zip')
            throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFile);
        return getEbook(file.buffer);
    }
    async bySlug(slug) {
        const book = await this.prisma.bookTemplate.findUnique(bookTemplateByIdFields(slug));
        if (!book)
            throw serverError(HttpStatus.BAD_REQUEST, adminErrors.bookNotFound);
        return book;
    }
    async parse(dto) {
        try {
            const bookTemplate = await this.prisma.bookTemplate.findMany({
                select: {
                    title: true
                }
            });
            const booksExists = await this.prisma.book.findMany({
                select: {
                    title: true
                }
            });
            const { browser, page } = await useParser();
            const books = await parseBookTable(page, dto.url, dto.page);
            for (const book of books) {
                try {
                    const { title, author, description, picture, genres, rating } = await parseCurrentBook(page, book.link);
                    if (bookTemplate.some(b => b.title === title.trim()) ||
                        booksExists.some(b => b.title === title.trim()))
                        continue;
                    if (rating < 2)
                        continue;
                    const goodGenres = await this.prisma.genre.findMany({
                        where: {
                            OR: genres.map(name => ({
                                name: {
                                    contains: String(name),
                                    mode: 'insensitive'
                                }
                            }))
                        }
                    });
                    await this.prisma.bookTemplate.create({
                        data: {
                            title: title.trim(),
                            author: author.name,
                            description,
                            picture,
                            rating,
                            genres: {
                                connect: goodGenres.map(genre => ({
                                    name: genre.name
                                }))
                            }
                        }
                    });
                }
                catch (error) {
                    console.error(error);
                }
            }
            await page.close();
            await browser.close();
        }
        catch (error) {
            console.error(error);
        }
    }
};
ParserService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ParserService);
export { ParserService };
//# sourceMappingURL=parser.service.js.map