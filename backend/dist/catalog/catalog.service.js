var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { returnBookObject } from '../book/return.book.object.js';
import { catalogSearchFields } from './catalog.fields.js';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import * as cacheManagerType from 'cache-manager';
import { RecommendationService } from '../recommendation/recommendation.service.js';
import { PrismaService } from '../utils/services/prisma.service.js';
let CatalogService = class CatalogService {
    prisma;
    recommendationService;
    cacheManager;
    constructor(prisma, recommendationService, cacheManager) {
        this.prisma = prisma;
        this.recommendationService = recommendationService;
        this.cacheManager = cacheManager;
    }
    search(query) {
        return this.prisma.book.findMany({
            where: catalogSearchFields(query),
            select: returnBookObject
        });
    }
    async featured(userId) {
        const alreadyUsedBookSlugs = [];
        const pushBooks = (books) => {
            alreadyUsedBookSlugs.push(...books.map(book => book.slug));
            return books;
        };
        const userSelectedGenres = await this.recommendationService.userSelectedGenresById(userId);
        const picksOfWeek = await this.picksOfTheWeek(alreadyUsedBookSlugs).then(pushBooks);
        const genres = await this.prisma.genre.findMany({});
        const bestSellingBooks = await this.bestSellersBooks(alreadyUsedBookSlugs).then(pushBooks);
        const newReleases = await this.newReleases(alreadyUsedBookSlugs).then(pushBooks);
        const booksBySelectedGenres = [];
        for (const genre of userSelectedGenres) {
            const books = await this.prisma.book.findMany({
                take: 10,
                select: returnBookObject,
                where: {
                    isPublic: true,
                    genres: {
                        some: {
                            id: genre.id
                        }
                    },
                    slug: {
                        notIn: alreadyUsedBookSlugs
                    }
                }
            });
            pushBooks(books);
            booksBySelectedGenres.push({
                genre,
                books
            });
        }
        return {
            picksOfWeek,
            genres,
            bestSellingBooks,
            newReleases,
            booksBySelectedGenres
        };
    }
    async picksOfTheWeek(skippedBookSlugs = []) {
        const picksOfTheWeek = await this.cacheManager.get('picksOfTheWeek');
        if (picksOfTheWeek)
            return picksOfTheWeek;
        const picks = await this.prisma.book.findMany({
            take: 10,
            include: {
                author: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
            where: {
                isPublic: true,
                slug: {
                    notIn: skippedBookSlugs
                }
            }
        });
        const timeToSave = 60 * 60 * 24 * 7;
        await this.cacheManager.set('picksOfTheWeek', picks, timeToSave);
        return picks;
    }
    bestSellersBooks(skippedBookSlugs = []) {
        return this.prisma.book.findMany({
            take: 10,
            where: {
                isPublic: true,
                slug: {
                    notIn: skippedBookSlugs
                }
            },
            orderBy: {
                rating: 'desc'
            },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });
    }
    newReleases(skippedBookSlugs = []) {
        return this.prisma.book.findMany({
            take: 10,
            include: {
                author: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
            where: {
                isPublic: true,
                slug: {
                    notIn: skippedBookSlugs
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }
};
CatalogService = __decorate([
    Injectable(),
    __param(2, Inject(CACHE_MANAGER)),
    __metadata("design:paramtypes", [PrismaService,
        RecommendationService, Object])
], CatalogService);
export { CatalogService };
//# sourceMappingURL=catalog.service.js.map