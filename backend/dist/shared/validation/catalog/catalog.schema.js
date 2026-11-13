import { z } from 'zod';
import { ShortBookSchema } from '../book/book.schema.js';
import { ShortGenreSchema } from '../genre/short-genre.schema.js';
export const FeaturedOutputSchema = z.object({
    picksOfWeek: z.array(ShortBookSchema),
    genres: z.array(ShortGenreSchema),
    bestSellingBooks: z.array(ShortBookSchema),
    newReleases: z.array(ShortBookSchema),
    booksBySelectedGenres: z.array(z.object({
        genre: ShortGenreSchema,
        books: z.array(ShortBookSchema)
    }))
});
//# sourceMappingURL=catalog.schema.js.map