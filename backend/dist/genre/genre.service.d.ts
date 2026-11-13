import { PrismaService } from '../utils/services/prisma.service.js';
export declare class GenreService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    catalog(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[]>;
    byId(genreId: string): Promise<{
        id: string;
        name: string;
        icon: string;
        emoji: string;
        books: {
            id: string;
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
            rating: number;
        }[];
    }>;
}
