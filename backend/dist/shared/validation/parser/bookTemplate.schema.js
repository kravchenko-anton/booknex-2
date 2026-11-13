import { z } from 'zod';
import { ShortGenreSchema } from '../genre/short-genre.schema.js';
import { BaseCatalogSchema } from '../index.js';
export const BookTemplateSchema = z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    description: z.string(),
    picture: z.string(),
    rating: z.number().max(5).min(1),
    genres: z.array(ShortGenreSchema)
});
export const BookTemplateCatalogOutputSchema = z
    .object({
    data: z.array(BookTemplateSchema)
})
    .merge(BaseCatalogSchema);
//# sourceMappingURL=bookTemplate.schema.js.map