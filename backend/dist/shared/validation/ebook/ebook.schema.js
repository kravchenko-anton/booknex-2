import { z } from 'zod';
import { ShortBookSchema } from '../book/book.schema.js';
import { ChapterPayloadSchema, ChapterSchema, OutputChapterSchema } from './chapter.schema.js';
export const EBookBaseSchema = z.object({
    id: z.string(),
    title: z
        .string()
        .max(100)
        .min(3)
        .refine(value => value !== 'undefined', {
        message: 'Name cannot be empty'
    })
        .refine(value => !value.includes('.epub'), {
        message: 'Title cannot include .epub'
    })
});
export const EbookOutputSchema = z
    .object({
    ebook: z.string(),
    file: z.string().optional().default(''),
    chapters: z.array(OutputChapterSchema).optional().default([])
})
    .merge(ShortBookSchema.pick({ title: true, picture: true }));
export const StoredEBookSchema = z
    .object({
    chapters: z.array(ChapterSchema).min(1)
})
    .merge(EBookBaseSchema);
export const EbookSchema = z
    .object({
    chapters: z.array(ChapterPayloadSchema).min(1)
})
    .merge(EBookBaseSchema);
//# sourceMappingURL=ebook.schema.js.map