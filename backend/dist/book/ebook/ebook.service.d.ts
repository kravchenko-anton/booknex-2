import { PrismaService } from '../../utils/services/prisma.service.js';
import type { StoredEBook } from './ebook.dto.js';
export declare class EbookService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    storedEbook(slug: string): Promise<StoredEBook[]>;
    ebookBySlug(slug: string): Promise<{
        file: string;
        chapters: {
            title: string;
            children: {
                name: string;
                link: string;
            }[];
        }[];
        id: string;
        title: string;
        picture: string;
        ebook: string;
    }>;
}
