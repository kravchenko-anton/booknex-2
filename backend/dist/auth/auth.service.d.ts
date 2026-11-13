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
            role: Role;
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
        };
    }>;
    issueToken(userId: string): {
        accessToken: string;
        refreshToken: string;
    };
    getPopular(): Promise<{
        id: string;
        name: string;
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
