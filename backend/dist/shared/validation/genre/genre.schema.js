import { z } from 'zod';
import { ShortBookSchema } from '../book/book.schema.js';
import { ShortGenreSchema } from './short-genre.schema.js';
export const FindOneGenreOutputSchema = z
    .object({
    books: z.array(ShortBookSchema)
})
    .merge(ShortGenreSchema);
//# sourceMappingURL=genre.schema.js.map