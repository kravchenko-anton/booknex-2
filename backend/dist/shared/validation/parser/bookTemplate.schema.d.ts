import { z } from 'zod';
export declare const BookTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    author: z.ZodString;
    description: z.ZodString;
    picture: z.ZodString;
    rating: z.ZodNumber;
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
}, "strip", z.ZodTypeAny, {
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
    }[];
}, {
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
    }[];
}>;
export declare const BookTemplateCatalogOutputSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        author: z.ZodString;
        description: z.ZodString;
        picture: z.ZodString;
        rating: z.ZodNumber;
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
    }, "strip", z.ZodTypeAny, {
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
        }[];
    }, {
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
        }[];
    }>, "many">;
} & {
    canLoadMore: z.ZodBoolean;
    totalPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
        }[];
    }[];
    canLoadMore: boolean;
    totalPages: number;
}, {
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
        }[];
    }[];
    canLoadMore: boolean;
    totalPages: number;
}>;
