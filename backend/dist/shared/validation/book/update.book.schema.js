import { z } from 'zod';
import { ShortGenreSchema } from '../genre/short-genre.schema.js';
export const UpdateBookSchema = z.object({
    title: z.string().optional(),
    authorId: z.string(),
    description: z.string().max(1000).min(10).optional(),
    ebook: z.string().min(1).optional(),
    readingTime: z.number().int().nonnegative().optional(),
    pagesCount: z.number().int().nonnegative().optional(),
    chapters: z.number().int().nonnegative().optional(),
    isPublic: z.boolean().optional(),
    recommendable: z.boolean().optional(),
    rating: z.number().min(1).positive().optional(),
    picture: z.string().optional(),
    genres: z.array(ShortGenreSchema).min(1).optional()
});
//# sourceMappingURL=update.book.schema.js.map