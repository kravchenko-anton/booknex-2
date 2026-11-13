import { z } from 'zod';
export declare const UnfoldOutputSchema: z.ZodObject<{
    chapters: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        id: string;
        text: string;
    }, {
        name: string;
        id: string;
        text: string;
    }>, "many">;
    images: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        href: z.ZodString;
        mimeType: z.ZodString;
        data: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        data: string;
        href: string;
        mimeType: string;
    }, {
        id: string;
        data: string;
        href: string;
        mimeType: string;
    }>, "many">;
    metadata: z.ZodOptional<z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        creator: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        cover: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        description?: string | undefined;
        title?: string | undefined;
        cover?: string | undefined;
        creator?: string | undefined;
    }, {
        description?: string | undefined;
        title?: string | undefined;
        cover?: string | undefined;
        creator?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    chapters: {
        name: string;
        id: string;
        text: string;
    }[];
    images: {
        id: string;
        data: string;
        href: string;
        mimeType: string;
    }[];
    metadata?: {
        description?: string | undefined;
        title?: string | undefined;
        cover?: string | undefined;
        creator?: string | undefined;
    } | undefined;
}, {
    chapters: {
        name: string;
        id: string;
        text: string;
    }[];
    images: {
        id: string;
        data: string;
        href: string;
        mimeType: string;
    }[];
    metadata?: {
        description?: string | undefined;
        title?: string | undefined;
        cover?: string | undefined;
        creator?: string | undefined;
    } | undefined;
}>;
