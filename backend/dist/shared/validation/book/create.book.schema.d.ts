import { z } from 'zod';
export declare const CreateBookSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodString;
    authorId: z.ZodString;
    description: z.ZodString;
    ebook: z.ZodString;
    readingTime: z.ZodOptional<z.ZodNumber>;
    pagesCount: z.ZodOptional<z.ZodNumber>;
    chapters: z.ZodOptional<z.ZodNumber>;
    rating: z.ZodNumber;
    picture: z.ZodString;
    keyPoints: z.ZodString;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        icon: z.ZodString;
        emoji: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }, {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    description: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    ebook: string;
    keyPoints: string;
    authorId: string;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
}, {
    description: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    ebook: string;
    keyPoints: string;
    authorId: string;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
}>;
export type CreateBookSchemaType = z.infer<typeof CreateBookSchema>;
