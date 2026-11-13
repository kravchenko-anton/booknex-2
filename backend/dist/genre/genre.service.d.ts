import { PrismaService } from '../utils/services/prisma.service.js';
export declare class GenreService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    catalog(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[]>;
    byId(genreId: string): Promise<{
        name: string;
        id: string;
        icon: string;
        emoji: string;
        books: {
            id: string;
            picture: string;
            rating: number;
            title: string;
            slug: string;
            author: {
                description: string;
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                picture: string;
            };
        }[];
    }>;
}
