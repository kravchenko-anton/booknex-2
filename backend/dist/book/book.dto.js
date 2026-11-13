import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { BookSchema, CatalogOutputSchema, FullBookSchema, infoBySlugSchema, ShortBookSchema } from '../shared/validation/book/book.schema.js';
import { CreateBookSchema } from '../shared/validation/book/create.book.schema.js';
import { UpdateBookSchema } from '../shared/validation/book/update.book.schema.js';
import { UploadEpubOutputSchema } from '../shared/validation/book/upload-epub.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class CreateBookDto extends createZodDto(CreateBookSchema) {
}
export class ShortBook extends createZodDto(ShortBookSchema) {
}
export class UpdateBookDto extends createZodDto(UpdateBookSchema) {
}
export class Book extends createZodDto(BookSchema) {
}
export class FullBook extends createZodDto(FullBookSchema) {
}
export class CatalogOutput extends createZodDto(CatalogOutputSchema) {
}
export class InfoBySlug extends createZodDto(infoBySlugSchema) {
}
export class UploadEpubOutput extends createZodDto(UploadEpubOutputSchema) {
}
//# sourceMappingURL=book.dto.js.map