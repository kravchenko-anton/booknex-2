import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { BookTemplateCatalogOutputSchema, BookTemplateSchema } from '../shared/validation/parser/bookTemplate.schema.js';
import { ParserSchema } from '../shared/validation/parser/parser.schema.js';
import { UnfoldOutputSchema } from '../shared/validation/parser/unfold.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class BookTemplate extends createZodDto(BookTemplateSchema) {
}
export class ParserDto extends createZodDto(ParserSchema) {
}
export class UnfoldOutput extends createZodDto(UnfoldOutputSchema) {
}
export class BookTemplateCatalogOutput extends createZodDto(BookTemplateCatalogOutputSchema) {
}
//# sourceMappingURL=parser.dto.js.map