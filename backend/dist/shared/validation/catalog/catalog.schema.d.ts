import { z } from 'zod';
export declare const FeaturedOutputSchema: z.ZodObject<{
    picksOfWeek: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        icon: z.ZodString;
        emoji: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }>, "many">;
    bestSellingBooks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
    newReleases: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
    booksBySelectedGenres: z.ZodArray<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">, "many">;
}, "strip", z.ZodTypeAny, {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    bestSellingBooks: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    newReleases: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    booksBySelectedGenres: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[][];
}, {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    bestSellingBooks: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    newReleases: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    booksBySelectedGenres: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[][];
}>;
