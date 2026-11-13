import { z } from 'zod';
export declare const UnfoldOutputSchema: z.ZodObject<{
    chapters: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        text: string;
        id: string;
        name: string;
    }, {
        text: string;
        id: string;
        name: string;
    }>, "many">;
    images: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        href: z.ZodString;
        mimeType: z.ZodString;
        data: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        data: string;
        id: string;
        href: string;
        mimeType: string;
    }, {
        data: string;
        id: string;
        href: string;
        mimeType: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    chapters: {
        text: string;
        id: string;
        name: string;
    }[];
    images: {
        data: string;
        id: string;
        href: string;
        mimeType: string;
    }[];
}, {
    chapters: {
        text: string;
        id: string;
        name: string;
    }[];
    images: {
        data: string;
        id: string;
        href: string;
        mimeType: string;
    }[];
}>;
