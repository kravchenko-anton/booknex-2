import { z } from 'zod';
export declare const UploadEpubOutputSchema: z.ZodObject<{
    slug: z.ZodString;
    title: z.ZodString;
}, "strip", z.ZodTypeAny, {
    title: string;
    slug: string;
}, {
    title: string;
    slug: string;
}>;
