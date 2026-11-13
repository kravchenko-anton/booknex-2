import { Prisma } from '../generated/prisma/client.js';
export declare const infoBySlug: {
    title: true;
    slug: true;
    isPublic: true;
    id: true;
    chapters: true;
    picture: true;
    author: {
        select: {
            id: true;
            name: true;
        };
    };
    description: true;
    readingTime: true;
    rating: true;
    genres: {
        select: Pick<Prisma.GenreSelect<import("@prisma/client/runtime/client").DefaultArgs>, "id" | "name" | "icon" | "emoji">;
    };
};
export declare const infoBySlugAdminFields: (bookId: string) => Prisma.BookSelect;
export declare const bookCatalogFields: ({ page, perPage, searchTerm }: {
    page: number;
    perPage: number;
    searchTerm: string;
}) => {
    readonly where?: {
        title: {
            contains: string;
        };
        id?: undefined;
    } | {
        id: string;
        title?: undefined;
    } | undefined;
    readonly skip?: number | undefined;
    readonly take: number;
    readonly select: {
        author: true;
        chapters: true;
        title: true;
        slug: true;
        picture: true;
        id: true;
        genres: {
            select: Pick<Prisma.GenreSelect<import("@prisma/client/runtime/client").DefaultArgs>, "id" | "name" | "icon" | "emoji">;
        };
        readingTime: true;
        rating: true;
        isPublic: true;
        description: true;
        mainGenre: {
            select: Pick<Prisma.GenreSelect<import("@prisma/client/runtime/client").DefaultArgs>, "id" | "name" | "icon" | "emoji">;
        };
    };
    readonly orderBy: {
        readonly isPublic: "asc";
    };
};
export declare const bookCreateFields: ({ dto, genreIds, mainGenreId, ebookName, readingTime, chaptersCount, pagesCount }: {
    dto: {
        keyPoints: string;
        title: string;
        picture: string;
        rating: number;
        description: string;
        slug: string;
        authorId: string;
    };
    genreIds: {
        id: string;
    }[];
    mainGenreId: string;
    ebookName: string;
    readingTime: number;
    chaptersCount: number;
    pagesCount: number;
}) => {
    pagesCount: number;
    slug: string;
    chapters: number;
    title: string;
    picture: string;
    rating: number;
    readingTime: number;
    description: string;
    ebook: string;
    author: {
        connect: {
            id: string;
        };
    };
    keyPoints: string;
    genres: {
        connect: {
            id: string;
        }[];
    };
    mainGenre: {
        connect: {
            id: string;
        };
    };
};
