import { ImpressionDto } from './impression.dto.js';
import { ImpressionService } from './impression.service.js';
export declare class ImpressionController {
    private readonly impressionService;
    constructor(impressionService: ImpressionService);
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
