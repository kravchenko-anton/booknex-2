import { StorageService } from '../storage/storage.service.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import type { Book, CreateBookDto, UpdateBookDto } from './book.dto.js';
export declare class BookService {
    private readonly prisma;
    private storageService;
    constructor(prisma: PrismaService, storageService: StorageService);
    infoBySlug(slug: string): Promise<{
        fromSameAuthor: {
            id: string;
            slug: string;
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
        }[];
        id: string;
        slug: string;
        description: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
        readingTime: number;
        chapters: number;
        isPublic: boolean;
        genres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
    }>;
    infoBySlugAdmin(id: string): Promise<{
        statistics: import("../utils/services/statisticReduce.service.js").StatisticReduceOutputType;
        id: string;
        slug: string;
        description: string;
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
        readingTime: number;
        chapters: number;
        isPublic: boolean;
        genres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        createdAt: Date;
        updatedAt: Date;
        recommendable: boolean;
        ebook: string;
        finishedBy: {
            password: string | null;
            id: string;
            goalMinutes: number;
            picture: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            socialId: string | null;
            fullName: string;
            location: string;
            authType: import("../generated/prisma/enums.js").AuthType;
            role: import("../generated/prisma/enums.js").Role;
        }[];
        readingBy: {
            password: string | null;
            id: string;
            goalMinutes: number;
            picture: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            socialId: string | null;
            fullName: string;
            location: string;
            authType: import("../generated/prisma/enums.js").AuthType;
            role: import("../generated/prisma/enums.js").Role;
        }[];
        savedBy: {
            password: string | null;
            id: string;
            goalMinutes: number;
            picture: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            socialId: string | null;
            fullName: string;
            location: string;
            authType: import("../generated/prisma/enums.js").AuthType;
            role: import("../generated/prisma/enums.js").Role;
        }[];
        _count: {
            mainGenre: number;
            genres: number;
            finishedBy: number;
            savedBy: number;
            readingBy: number;
            readingHistory: number;
            reactions: number;
            impressions: number;
            bookSeries: number;
            Collections: number;
            author: number;
        };
        pagesCount: number;
        mainGenreId: string;
        keyPoints: string;
        authorId: string;
        bookSeriesId: string | null;
        mainGenre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
            createdAt: Date;
            updatedAt: Date;
        };
        reactions: {
            type: string;
            text: string;
            id: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
            bookId: string;
            xpath: string;
            startOffset: number;
            endOffset: number;
            userId: string;
        }[];
        impressions: {
            id: string;
            rating: number;
            createdAt: Date;
            updatedAt: Date;
            bookId: string;
            userId: string;
            tags: string[];
            comment: string | null;
        }[];
        bookSeries: {
            id: string;
            description: string;
            title: string;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        Collections: {
            id: string;
            description: string;
            title: string;
            createdAt: Date;
            updatedAt: Date;
            banner: string;
        }[];
    }>;
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            id: string;
            slug: string;
            description: string;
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
            readingTime: number;
            chapters: number;
            isPublic: boolean;
            genres: {
                id: string;
                name: string;
                icon: string;
                emoji: string;
            }[];
            mainGenre: {
                id: string;
                name: string;
                icon: string;
                emoji: string;
            };
        }[];
        canLoadMore: boolean;
        totalPages: number;
    }>;
    create(dto: CreateBookDto): Promise<void>;
    remove(slug: string): Promise<void>;
    update(slug: string, dto: UpdateBookDto): Promise<void>;
    getGenres(genres: Book['genres']): Promise<{
        mainGenreId: string;
        genreIds: {
            id: string;
        }[];
    }>;
}
