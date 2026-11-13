import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { FindOneGenreOutputSchema } from '../shared/validation/genre/genre.schema.js';
import { ShortGenreSchema } from '../shared/validation/genre/short-genre.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class FindOneGenreOutput extends createZodDto(FindOneGenreOutputSchema) {
}
export class ShortGenre extends createZodDto(ShortGenreSchema) {
}
//# sourceMappingURL=genre.dto.js.map