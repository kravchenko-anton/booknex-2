import { PrismaService } from '../utils/services/prisma.service.js';
import type { ImpressionDto } from './impression.dto.js';
export declare class ImpressionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, slug: string, dto: ImpressionDto): Promise<{
        id: string;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
        bookId: string;
        userId: string;
        tags: string[];
        comment: string | null;
    }>;
}
