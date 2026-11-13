import { ImpressionDto } from './impression.dto.js';
import { ImpressionService } from './impression.service.js';
export declare class ImpressionController {
    private readonly impressionService;
    constructor(impressionService: ImpressionService);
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
