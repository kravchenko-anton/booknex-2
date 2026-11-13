import { StorageService } from '../storage/storage.service.js';
import type { UploadedFile } from '../types/uploaded-file.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import type { Book, CreateBookDto, UpdateBookDto } from './book.dto.js';
export declare class BookService {
    private readonly prisma;
    private storageService;
    constructor(prisma: PrismaService, storageService: StorageService);
    infoBySlug(slug: string, userId?: string | null): Promise<{
        fromSameAuthor: {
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
        description: string;
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        readingTime: number;
        chapters: number;
        isPublic: boolean;
        genres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        author: {
            name: string;
            id: string;
        };
    }>;
    uploadEpub(userId: string, file: UploadedFile): Promise<{
        title: string;
        slug: string;
    }>;
    private normalizeTitle;
    private uniqueSlug;
    private createFallbackCoverBuffer;
    infoBySlugAdmin(id: string): Promise<{
        statistics: import("../utils/services/statisticReduce.service.js").StatisticReduceOutputType;
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        picture: string;
        reactions: {
            type: string;
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            text: string;
            xpath: string;
            startOffset: number;
            endOffset: number;
            userId: string;
            bookId: string;
        }[];
        impressions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            bookId: string;
            rating: number;
            tags: string[];
            comment: string | null;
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
            owner: number;
        };
        rating: number;
        title: string;
        slug: string;
        recommendable: boolean;
        ebook: string;
        readingTime: number;
        chapters: number;
        pagesCount: number;
        isPublic: boolean;
        mainGenreId: string;
        keyPoints: string;
        authorId: string;
        ownerId: string | null;
        bookSeriesId: string | null;
        mainGenre: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            icon: string;
            emoji: string;
        };
        genres: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            icon: string;
            emoji: string;
        }[];
        finishedBy: {
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            socialId: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            goalMinutes: number;
            password: string | null;
            authType: import("../generated/prisma/enums.js").AuthType;
            picture: string;
            fullName: string;
            location: string;
        }[];
        savedBy: {
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            socialId: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            goalMinutes: number;
            password: string | null;
            authType: import("../generated/prisma/enums.js").AuthType;
            picture: string;
            fullName: string;
            location: string;
        }[];
        readingBy: {
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            socialId: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            goalMinutes: number;
            password: string | null;
            authType: import("../generated/prisma/enums.js").AuthType;
            picture: string;
            fullName: string;
            location: string;
        }[];
        bookSeries: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
        } | null;
        Collections: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            banner: string;
        }[];
        author: {
            description: string;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
        };
        owner: {
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            socialId: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            goalMinutes: number;
            password: string | null;
            authType: import("../generated/prisma/enums.js").AuthType;
            picture: string;
            fullName: string;
            location: string;
        } | null;
    }>;
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            description: string;
            id: string;
            picture: string;
            rating: number;
            title: string;
            slug: string;
            readingTime: number;
            chapters: number;
            isPublic: boolean;
            mainGenre: {
                name: string;
                id: string;
                icon: string;
                emoji: string;
            };
            genres: {
                name: string;
                id: string;
                icon: string;
                emoji: string;
            }[];
            author: {
                description: string;
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                picture: string;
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
