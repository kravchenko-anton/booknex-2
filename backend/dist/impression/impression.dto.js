import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { ImpressionBookSchema } from '../shared/validation/impression/impression.book.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class ImpressionDto extends createZodDto(ImpressionBookSchema) {
}
//# sourceMappingURL=impression.dto.js.map