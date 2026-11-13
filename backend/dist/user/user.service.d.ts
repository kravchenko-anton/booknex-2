import type { ReadingHistory } from './user.dto.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../utils/services/prisma.service.js';
export declare class UserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUserById(id: string, selectObject?: Prisma.UserSelect): Promise<{
        password: string | null;
        id: string;
        readingHistory: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
            scrollPosition: number;
            startDate: Date;
            startProgress: number;
            endProgress: number;
            bookId: string;
            userId: string;
        }[];
        goalMinutes: number;
        picture: string;
        createdAt: Date;
        updatedAt: Date;
        _count: {
            selectedGenres: number;
            reactions: number;
            impressions: number;
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
            readingHistory: number;
        };
        email: string;
        socialId: string | null;
        fullName: string;
        location: string;
        selectedGenres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        savedBooks: {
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
        }[];
        finishedBooks: {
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
        }[];
        readingBooks: {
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
        }[];
        authType: import("../generated/prisma/enums.js").AuthType;
        role: import("../generated/prisma/enums.js").Role;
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
        finishedBooks: {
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
        savedBooks: {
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
    }>;
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            statistics: import("../utils/services/statisticReduce.service.js").StatisticReduceOutputType;
            id: string;
            picture: string;
            createdAt: Date;
            _count: {
                savedBooks: number;
                finishedBooks: number;
                readingBooks: number;
            };
            email: string;
            socialId: string | null;
            fullName: string;
            location: string;
            selectedGenres: {
                id: string;
                name: string;
                icon: string;
                emoji: string;
            }[];
            role: import("../generated/prisma/enums.js").Role;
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
