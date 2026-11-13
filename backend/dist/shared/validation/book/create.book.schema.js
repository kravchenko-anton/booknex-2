import { z } from 'zod';
import { ShortGenreSchema } from '../genre/short-genre.schema.js';
export const CreateBookSchema = z.object({
    title: z.string(),
    slug: z.string(),
    authorId: z.string(),
    description: z.string().max(1000).min(10),
    ebook: z.string().min(1),
    readingTime: z.number().int().nonnegative().optional(),
    pagesCount: z.number().int().nonnegative().optional(),
    chapters: z.number().int().nonnegative().optional(),
    rating: z.number().min(1).positive(),
    picture: z.string(),
    keyPoints: z.string(),
    genres: z.array(ShortGenreSchema).min(1)
});
//# sourceMappingURL=create.book.schema.js.map