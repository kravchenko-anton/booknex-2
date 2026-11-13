import { CreateReaction, ReactionByBookOutput, UpdateReaction } from './reaction.dto.js';
import { ReactionService } from './reaction.service.js';
export declare class ReactionController {
    private readonly reactionService;
    constructor(reactionService: ReactionService);
    create(userId: string, dto: CreateReaction): Promise<{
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
    reactionList(userId: string): Promise<({
        picture: string;
        title: string;
        slug: string;
        author: string;
        count: number;
    } | null)[]>;
    reactionByBook(id: string, userId: string): Promise<ReactionByBookOutput[]>;
    update(userId: string, dto: UpdateReaction): Promise<{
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
