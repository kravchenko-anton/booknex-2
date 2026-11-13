import { z } from 'zod';
export declare const ImpressionBookSchema: z.ZodObject<{
    rating: z.ZodNumber;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    comment: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    rating: number;
    tags?: string[] | undefined;
    comment?: string | undefined;
}, {
    rating: number;
    tags?: string[] | undefined;
    comment?: string | undefined;
}>;
export type ReviewBookType = z.infer<typeof ImpressionBookSchema>;
