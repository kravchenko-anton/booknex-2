import { PrismaService } from '../../utils/services/prisma.service.js';
import type { StoredEBook } from './ebook.dto.js';
export declare class EbookService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    storedEbook(slug: string): Promise<StoredEBook[]>;
    ebookBySlug(slug: string, userId?: string | null): Promise<{
        file: string;
        chapters: {
            title: string;
            children: {
                name: string;
                link: string;
            }[];
        }[];
        id: string;
        picture: string;
        title: string;
        ebook: string;
    }>;
}
