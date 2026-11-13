import type { ShortBook } from '../book/book.dto.js';
import * as cacheManagerType from 'cache-manager';
import { RecommendationService } from '../recommendation/recommendation.service.js';
import { PrismaService } from '../utils/services/prisma.service.js';
export declare class CatalogService {
    private readonly prisma;
    private readonly recommendationService;
    private cacheManager;
    constructor(prisma: PrismaService, recommendationService: RecommendationService, cacheManager: cacheManagerType.Cache);
    search(query: string): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            description: string;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
        };
    }[]>;
    featured(userId: string): Promise<{
        picksOfWeek: ShortBook[];
        genres: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            icon: string;
            emoji: string;
        }[];
        bestSellingBooks: ShortBook[];
        newReleases: ShortBook[];
        booksBySelectedGenres: {
            genre: {
                name: string;
                id: string;
                icon: string;
                emoji: string;
            };
            books: {
                id: string;
                picture: string;
                rating: number;
                title: string;
                slug: string;
                author: {
                    description: string;
                    name: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    picture: string;
                };
            }[];
        }[];
    }>;
    picksOfTheWeek(skippedBookSlugs?: string[]): Promise<ShortBook[]>;
    private bestSellersBooks;
    private newReleases;
}
