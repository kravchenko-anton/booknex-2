import { z } from 'zod';
export declare const FindOneGenreOutputSchema: z.ZodObject<{
    books: z.ZodArray<z.ZodObject<{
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
} & {
    id: z.ZodString;
    name: z.ZodString;
    icon: z.ZodString;
    emoji: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    icon: string;
    emoji: string;
    books: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
}, {
    id: string;
    name: string;
    icon: string;
    emoji: string;
    books: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
}>;
