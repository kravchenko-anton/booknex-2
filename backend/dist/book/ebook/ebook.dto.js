import { createZodDto } from '../../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { z } from 'zod';
import { ChapterPayloadSchema, ChapterSchema } from '../../shared/validation/ebook/chapter.schema.js';
import { EbookOutputSchema, StoredEBookSchema } from '../../shared/validation/ebook/ebook.schema.js';
extendZodWithOpenApi(z);
export class ChapterType extends createZodDto(ChapterSchema) {
}
export class StoredEBook extends createZodDto(StoredEBookSchema) {
}
export class BaseChapter extends createZodDto(ChapterPayloadSchema) {
}
export class EbookOutput extends createZodDto(EbookOutputSchema) {
}
//# sourceMappingURL=ebook.dto.js.map