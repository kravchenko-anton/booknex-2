import { z } from 'zod';
export declare const ReactionListOutputSchema: z.ZodObject<{
    count: z.ZodNumber;
    picture: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    author: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
    title: string;
    picture: string;
    author: string;
    count: number;
}, {
    slug: string;
    title: string;
    picture: string;
    author: string;
    count: number;
}>;
export declare const ReactionByBookOutputSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodString;
    text: z.ZodString;
    xpath: z.ZodString;
    createdAt: z.ZodDate;
    startOffset: z.ZodNumber;
    endOffset: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    type: string;
    text: string;
    id: string;
    createdAt: Date;
    xpath: string;
    startOffset: number;
    endOffset: number;
}, {
    type: string;
    text: string;
    id: string;
    createdAt: Date;
    xpath: string;
    startOffset: number;
    endOffset: number;
}>;
