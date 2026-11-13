import { PrismaService } from '../utils/services/prisma.service.js';
import type { ParserDto } from './parser.dto.js';
import type { UploadedFile } from '../types/uploaded-file.js';
export declare class ParserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    catalog(searchTerm: string, page: number): Promise<{
        data: {
            id: string;
            description: string;
            title: string;
            picture: string;
            author: string;
            rating: number;
            genres: {
                id: string;
                name: string;
                icon: string;
                emoji: string;
                createdAt: Date;
                updatedAt: Date;
            }[];
        }[];
        canLoadMore: boolean;
        totalPages: number;
    }>;
    remove(id: string): Promise<{
        id: string;
        description: string;
        title: string;
        picture: string;
        author: string;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    unfold(file: UploadedFile): Promise<import("./parser.dto.js").UnfoldOutput>;
    bySlug(slug: string): Promise<{
        id: string;
        description: string;
        title: string;
        picture: string;
        author: string;
        rating: number;
        genres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
    parse(dto: ParserDto): Promise<void>;
}
