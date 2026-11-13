import type { UpdateReaction } from './reaction.dto.js';
import { PrismaService } from '../utils/services/prisma.service.js';
import type { CreateReaction } from '../shared/api-client/index.js';
export declare class ReactionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createReactionDto: CreateReaction): Promise<{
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
    }>;
    update(userId: string, updateReactionDto: UpdateReaction): Promise<{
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
    }>;
    reactionByBook(booId: string, userId: string): Promise<{
        type: string;
        text: string;
        id: string;
        createdAt: Date;
        xpath: string;
        startOffset: number;
        endOffset: number;
    }[]>;
    reactionList(userId: string): Promise<({
        count: number;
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
    } | undefined)[]>;
    remove(id: string, userId: string): Promise<{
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
    }>;
}
