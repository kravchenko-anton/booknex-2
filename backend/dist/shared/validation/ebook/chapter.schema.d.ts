import { z } from 'zod';
export declare const ChapterPayloadSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    text: string;
    id: string;
    name: string;
}, {
    text: string;
    id: string;
    name: string;
}>;
export declare const OutputChapterChildSchema: z.ZodObject<{
    name: z.ZodString;
    link: z.ZodString;
}, "strip", z.ZodTypeAny, {
    link: string;
    name: string;
}, {
    link: string;
    name: string;
}>;
export declare const OutputChapterSchema: z.ZodObject<{
    title: z.ZodString;
    children: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        link: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        link: string;
        name: string;
    }, {
        link: string;
        name: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    title: string;
    children: {
        link: string;
        name: string;
    }[];
}, {
    title: string;
    children: {
        link: string;
        name: string;
    }[];
}>;
export declare const ChapterSchema: z.ZodObject<{
    romanNumber: z.ZodString;
    readingTime: z.ZodNumber;
} & {
    id: z.ZodString;
    name: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    text: string;
    id: string;
    name: string;
    readingTime: number;
    romanNumber: string;
}, {
    text: string;
    id: string;
    name: string;
    readingTime: number;
    romanNumber: string;
}>;
export type ChapterType = z.infer<typeof ChapterSchema>;
