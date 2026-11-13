import { PrismaService } from '../utils/services/prisma.service.js';
import type { ParserDto } from './parser.dto.js';
import type { UploadedFile } from '../types/uploaded-file.js';
export declare class ParserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            description: string;
            id: string;
            picture: string;
            rating: number;
            title: string;
            genres: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                icon: string;
                emoji: string;
            }[];
            author: string;
        }[];
        canLoadMore: boolean;
        totalPages: number;
    }>;
    remove(id: string): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        picture: string;
        rating: number;
        title: string;
        author: string;
    }>;
    unfold(file: UploadedFile): Promise<import("./parser.dto.js").UnfoldOutput>;
    bySlug(slug: string): Promise<{
        description: string;
        id: string;
        picture: string;
        rating: number;
        title: string;
        genres: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            icon: string;
            emoji: string;
        }[];
        author: string;
    }>;
    parse(dto: ParserDto): Promise<void>;
}
