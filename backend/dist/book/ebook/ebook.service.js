var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { wrapEbookInLogic } from './helpers/wrapEbookInLogic.js';
import { HttpStatus, Injectable } from '@nestjs/common';
import { getFileUrl } from '../../shared/api-config.js';
import { globalErrors } from '../../shared/errors.js';
import { getServerBookHtml } from '../../shared/helpers/getBookHtml.js';
import { slugify } from '../../shared/helpers/slugify.js';
import { StoredEBookSchema } from '../../shared/validation/ebook/ebook.schema.js';
import { JSDOM } from 'jsdom';
import { z } from 'zod';
import { serverError } from '../../utils/helpers/server-error.js';
import { PrismaService } from '../../utils/services/prisma.service.js';
let EbookService = class EbookService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async storedEbook(slug) {
        const book = await this.prisma.book.findUnique({
            where: { slug },
            select: {
                id: true,
                ebook: true
            }
        });
        if (!book) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError);
        }
        const ebook = await fetch(getFileUrl(book.ebook))
            .then(result => result.json())
            .catch(() => null);
        if (!ebook) {
            console.log('error', 'not found ebook' + slug);
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError);
        }
        const errors = z.array(StoredEBookSchema).safeParse(ebook);
        if (!errors.success) {
            console.log('error', 'not valid ebook' + slug, errors.error);
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
        }
        return ebook;
    }
    async ebookBySlug(slug, userId) {
        const book = await this.prisma.book.findUnique({
            where: { slug },
            select: {
                id: true,
                title: true,
                ebook: true,
                picture: true,
                ownerId: true,
                isPublic: true
            }
        });
        if (!book) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError);
        }
        if (book.ownerId && book.ownerId !== userId) {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.unknownError);
        }
        const { ownerId: _ownerId, isPublic: _isPublic, ...publicBook } = book;
        if (!book.ebook.split('?')[0].toLowerCase().endsWith('.json')) {
            return {
                ...publicBook,
                file: '',
                chapters: []
            };
        }
        const ebook = await this.storedEbook(slug);
        const ebookString = ebook
            .map(({ chapters, title }) => chapters
            .map(({ text, name, romanNumber, readingTime, id }) => getServerBookHtml({
            name,
            id,
            sectionId: `${slugify(name + ' ' + title)}_${id}`,
            text,
            readingTime,
            romanNumber
        }))
            .join(' '))
            .join(' ');
        const dom = new JSDOM(ebookString);
        const images = dom.window.document.querySelectorAll('img');
        for (const image of images) {
            const sourcePath = image.getAttribute('src');
            if (sourcePath) {
                image.src = getFileUrl(sourcePath);
            }
            else {
                image.remove();
            }
        }
        const file = dom.window.document.documentElement.outerHTML.toString();
        return {
            ...publicBook,
            file: wrapEbookInLogic(file, book.picture, book.title),
            chapters: ebook.map(({ title, chapters }) => ({
                title,
                children: chapters.map(({ name, id }) => ({
                    name,
                    link: `${slugify(name + ' ' + title)}_${id}`
                }))
            }))
        };
    }
};
EbookService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], EbookService);
export { EbookService };
//# sourceMappingURL=ebook.service.js.map