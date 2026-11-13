import { z } from 'zod';
import { EbookSchema } from '../ebook/ebook.schema.js';
import { ShortGenreSchema } from '../genre/short-genre.schema.js';
export const UpdateBookSchema = z.object({
    title: z.string().optional(),
    authorId: z.string(),
    description: z.string().max(1000).min(10).optional(),
    ebook: z.array(EbookSchema).min(1).optional(),
    isPublic: z.boolean().optional(),
    recommendable: z.boolean().optional(),
    rating: z.number().min(1).positive().optional(),
    picture: z.string().optional(),
    genres: z.array(ShortGenreSchema).min(1).optional()
});
//# sourceMappingURL=update.book.schema.js.map