import { PrismaService } from '../utils/services/prisma.service.js';
import type { ImpressionDto } from './impression.dto.js';
export declare class ImpressionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, slug: string, dto: ImpressionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        bookId: string;
        rating: number;
        tags: string[];
        comment: string | null;
    }>;
}
