import type { ReadingHistory } from './user.dto.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../utils/services/prisma.service.js';
export declare class UserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUserById(id: string, selectObject?: Prisma.UserSelect): Promise<{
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
        selectedGenres: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            icon: string;
            emoji: string;
        }[];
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
        savedBooks: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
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
        }[];
        finishedBooks: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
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
        }[];
        readingBooks: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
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
        }[];
        ownedBooks: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            picture: string;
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
        }[];
        readingHistory: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            bookId: string;
            clientSessionId: string | null;
            startDate: Date;
            endDate: Date;
            readingTimeMs: number;
            scrollPosition: number;
            startProgress: number;
            endProgress: number;
            progressDelta: number;
        }[];
        _count: {
            selectedGenres: number;
            reactions: number;
            impressions: number;
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
            ownedBooks: number;
            readingHistory: number;
        };
    }>;
    syncHistory(dto: ReadingHistory[], userId: string): Promise<void>;
    adjustGoal(userId: string, goal: number): Promise<void>;
    userStatistics(userId: string): Promise<{
        userSteak: number;
        pepTalk: string;
        progressByCurrentWeek: import("../shared/api-client/index.js").UserStatisticsProgressByCurrentWeekInner[];
        goalMinutes: number;
    }>;
    library(userId: string): Promise<{
        readingBooks: {
            readingHistory: {
                scrollPosition: number;
                endDate: Date;
                progress: number;
            };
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
        finishedBooks: {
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
        savedBooks: {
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
    }>;
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            statistics: import("../utils/services/statisticReduce.service.js").StatisticReduceOutputType;
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            socialId: string | null;
            id: string;
            createdAt: Date;
            picture: string;
            fullName: string;
            location: string;
            selectedGenres: {
                name: string;
                id: string;
                icon: string;
                emoji: string;
            }[];
            _count: {
                savedBooks: number;
                finishedBooks: number;
                readingBooks: number;
            };
        }[];
        canLoadMore: boolean;
        totalPages: number;
    }>;
    remove(id: string): Promise<void>;
    startReading(userId: string, slug: string): Promise<void>;
    removeFromLibrary(userId: string, slug: string): Promise<void>;
    finishReading(userId: string, slug: string): Promise<void>;
    toggleSave(userId: string, slug: string): Promise<boolean>;
    private checkBookExist;
    isSaved(userId: string, slug: string): Promise<boolean>;
}
