import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { GptExplainSchema } from '../shared/validation/reading/gpt-explain.schema.js';
import { TranslateTextSchema } from '../shared/validation/reading/translate.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class GptExplain extends createZodDto(GptExplainSchema) {
}
export class TranslateText extends createZodDto(TranslateTextSchema) {
}
//# sourceMappingURL=reading.dto.js.map