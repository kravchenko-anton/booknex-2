import { z } from 'zod';
export declare const UpdateReactionSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    text: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    xpath: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    startOffset: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    endOffset: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    type?: string | undefined;
    text?: string | undefined;
    id?: string | undefined;
    description?: string | undefined;
    xpath?: string | undefined;
    startOffset?: number | undefined;
    endOffset?: number | undefined;
}, {
    type?: string | undefined;
    text?: string | undefined;
    id?: string | undefined;
    description?: string | undefined;
    xpath?: string | undefined;
    startOffset?: number | undefined;
    endOffset?: number | undefined;
}>;
export type UpdateReactionSchemaType = z.infer<typeof UpdateReactionSchema>;
