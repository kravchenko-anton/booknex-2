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
        title: string;
        picture: string;
        author: {
            id: string;
            description: string;
            name: string;
            picture: string;
            createdAt: Date;
            updatedAt: Date;
        };
        rating: number;
    }[]>;
    featured(userId: string): Promise<{
        picksOfWeek: ShortBook[];
        genres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        bestSellingBooks: ShortBook[];
        newReleases: ShortBook[];
        booksBySelectedGenres: ({
            author: {
                id: string;
                name: string;
            };
        } & {
            id: string;
            slug: string;
            description: string;
            title: string;
            picture: string;
            rating: number;
            readingTime: number;
            chapters: number;
            isPublic: boolean;
            createdAt: Date;
            updatedAt: Date;
            recommendable: boolean;
            ebook: string;
            pagesCount: number;
            mainGenreId: string;
            keyPoints: string;
            authorId: string;
            bookSeriesId: string | null;
        })[][];
    }>;
    picksOfTheWeek(skippedBookSlugs?: string[]): Promise<ShortBook[]>;
    private bestSellersBooks;
    private newReleases;
}
