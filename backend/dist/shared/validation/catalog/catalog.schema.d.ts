import { z } from 'zod';
export declare const FeaturedOutputSchema: z.ZodObject<{
    picksOfWeek: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        slug: z.ZodString;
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
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        slug: string;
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
        slug: z.ZodString;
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
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        slug: string;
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
        slug: z.ZodString;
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
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
    booksBySelectedGenres: z.ZodArray<z.ZodObject<{
        genre: z.ZodObject<{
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
        }>;
        books: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            slug: z.ZodString;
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
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }, {
            id: string;
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        books: {
            id: string;
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }[];
        genre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        };
    }, {
        books: {
            id: string;
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }[];
        genre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        };
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
        id: string;
        slug: string;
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
        slug: string;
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
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    booksBySelectedGenres: {
        books: {
            id: string;
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }[];
        genre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        };
    }[];
}, {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
        id: string;
        slug: string;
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
        slug: string;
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
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    booksBySelectedGenres: {
        books: {
            id: string;
            slug: string;
            title: string;
            picture: string;
            author: {
                id: string;
                name: string;
            };
            rating: number;
        }[];
        genre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        };
    }[];
}>;
