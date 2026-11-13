import { z } from 'zod';
export declare const ParserSchema: z.ZodObject<{
    url: z.ZodString;
    page: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    url: string;
    page: number;
}, {
    url: string;
    page: number;
}>;
