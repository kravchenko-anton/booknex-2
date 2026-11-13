import { z } from 'zod';
export declare const ImpressionSchema: z.ZodObject<{
    tags: z.ZodArray<z.ZodString, "many">;
    text: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    rating: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    rating: number;
    tags: string[];
    text?: string | null | undefined;
}, {
    rating: number;
    tags: string[];
    text?: string | null | undefined;
}>;
