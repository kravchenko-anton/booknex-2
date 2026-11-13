import type { EnvConfig } from '../utils/config/env-config.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role, type User } from '../generated/prisma/client.js';
import { UserService } from '../user/user.service.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import type { AppleAuthDto, GoogleAuthDto } from './auth.dto.js';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    private readonly usersService;
    private readonly configService;
    private google;
    constructor(prisma: PrismaService, jwt: JwtService, usersService: UserService, configService: ConfigService<EnvConfig>);
    googleSign(dto: GoogleAuthDto): Promise<{
        accessToken: string;
        refreshToken: string;
        type: string;
        user: {
            id: string;
            email: string;
            role: Role;
        };
    }>;
    appleSign(dto: AppleAuthDto): Promise<{
        accessToken: string;
        refreshToken: string;
        type: string;
        user: {
            id: string;
            email: string;
            role: Role;
        };
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            email: string;
            role: Role;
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
        };
    }>;
    issueToken(userId: string): {
        accessToken: string;
        refreshToken: string;
    };
    getPopular(): Promise<{
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[]>;
    checkEmailExist(email: string): Promise<void>;
    userFields(user: Pick<User, 'id' | 'email' | 'role'>): {
        id: string;
        email: string;
        role: Role;
    };
}
