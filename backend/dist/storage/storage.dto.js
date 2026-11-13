import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { UploadOutputSchema } from '../shared/validation/upload/upload.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class UploadOutputDto extends createZodDto(UploadOutputSchema) {
}
//# sourceMappingURL=storage.dto.js.map