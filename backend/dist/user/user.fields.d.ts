import { Prisma } from '../generated/prisma/client.js';
export declare const userLibraryFields: (userId: string) => {
    readonly where: {
        readonly id: string;
    };
    readonly select: {
        readingBooks: {
            select: {
                readingHistory: {
                    select: {
                        id: true;
                        scrollPosition: true;
                        endProgress: true;
                        endDate: true;
                    };
                    orderBy: {
                        endDate: "desc";
                    };
                    take: number;
                };
                id?: boolean | undefined;
                picture?: boolean | undefined;
                rating?: boolean | undefined;
                title?: boolean | undefined;
                slug?: boolean | undefined;
                author?: boolean | Prisma.AuthorDefaultArgs<import("@prisma/client/runtime/client").DefaultArgs> | undefined;
            };
            where: Prisma.BookWhereInput;
        };
        finishedBooks: {
            select: Pick<Prisma.BookSelect<import("@prisma/client/runtime/client").DefaultArgs>, "id" | "picture" | "rating" | "title" | "slug" | "author">;
            where: Prisma.BookWhereInput;
        };
        savedBooks: {
            select: Pick<Prisma.BookSelect<import("@prisma/client/runtime/client").DefaultArgs>, "id" | "picture" | "rating" | "title" | "slug" | "author">;
            where: Prisma.BookWhereInput;
        };
    };
};
export declare const userCatalogFields: ({ page, perPage, searchTerm }: {
    page: number;
    perPage: number;
    searchTerm: string;
}) => {
    readonly where?: {
        fullName: {
            contains: string;
        };
        id?: undefined;
    } | {
        id: string;
        fullName?: undefined;
    } | undefined;
    readonly skip?: number | undefined;
    readonly take: number;
    readonly select: {
        picture: true;
        socialId: true;
        role: true;
        createdAt: true;
        fullName: true;
        location: true;
        selectedGenres: {
            select: Pick<Prisma.GenreSelect<import("@prisma/client/runtime/client").DefaultArgs>, "name" | "id" | "icon" | "emoji">;
        };
        readingHistory: {
            orderBy: {
                endDate: "asc";
            };
            select: {
                endDate: true;
                progressDelta: true;
                readingTimeMs: true;
                scrollPosition: true;
                startDate: true;
                book: {
                    select: {
                        pagesCount: true;
                    };
                };
            };
        };
        _count: {
            select: {
                savedBooks: true;
                finishedBooks: true;
                readingBooks: true;
            };
        };
        email?: boolean | undefined;
        id?: boolean | undefined;
    };
};
export declare const userFinishReadingBookFields: (slug: string) => {
    readingBooks: {
        disconnect: {
            slug: string;
        };
    };
    savedBooks: {
        disconnect: {
            slug: string;
        };
    };
    finishedBooks: {
        connect: {
            slug: string;
        };
    };
};
export declare const userRemoveFromLibraryFields: (slug: string) => {
    readingBooks: {
        disconnect: {
            slug: string;
        };
    };
    savedBooks: {
        disconnect: {
            slug: string;
        };
    };
    finishedBooks: {
        disconnect: {
            slug: string;
        };
    };
};
export declare const userStartReadingBookFields: (slug: string) => {
    readingBooks: {
        connect: {
            slug: string;
        };
    };
    savedBooks: {
        disconnect: {
            slug: string;
        };
    };
    finishedBooks: {
        disconnect: {
            slug: string;
        };
    };
};
export declare const userToggleSaveFields: ({ isSavedExist, slug }: {
    isSavedExist: boolean;
    slug: string;
}) => {
    readingBooks?: {
        disconnect: {
            slug: string;
        };
    } | undefined;
    finishedBooks?: {
        disconnect: {
            slug: string;
        };
    } | undefined;
    savedBooks: {
        [x: string]: {
            slug: string;
        };
    };
};
