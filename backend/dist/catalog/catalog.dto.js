import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { FeaturedOutputSchema } from '../shared/validation/catalog/catalog.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class FeaturedOutput extends createZodDto(FeaturedOutputSchema) {
}
//# sourceMappingURL=catalog.dto.js.map