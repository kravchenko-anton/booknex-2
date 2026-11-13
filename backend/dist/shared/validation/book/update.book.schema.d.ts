import { z } from 'zod';
export declare const UpdateBookSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    authorId: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    ebook: z.ZodOptional<z.ZodString>;
    readingTime: z.ZodOptional<z.ZodNumber>;
    pagesCount: z.ZodOptional<z.ZodNumber>;
    chapters: z.ZodOptional<z.ZodNumber>;
    isPublic: z.ZodOptional<z.ZodBoolean>;
    recommendable: z.ZodOptional<z.ZodBoolean>;
    rating: z.ZodOptional<z.ZodNumber>;
    picture: z.ZodOptional<z.ZodString>;
    genres: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    authorId: string;
    description?: string | undefined;
    picture?: string | undefined;
    rating?: number | undefined;
    title?: string | undefined;
    recommendable?: boolean | undefined;
    ebook?: string | undefined;
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
    isPublic?: boolean | undefined;
    genres?: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[] | undefined;
}, {
    authorId: string;
    description?: string | undefined;
    picture?: string | undefined;
    rating?: number | undefined;
    title?: string | undefined;
    recommendable?: boolean | undefined;
    ebook?: string | undefined;
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
    isPublic?: boolean | undefined;
    genres?: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[] | undefined;
}>;
export type UpdateBookSchemaType = z.infer<typeof UpdateBookSchema>;
