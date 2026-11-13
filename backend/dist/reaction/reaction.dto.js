import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { CreateReactionSchema } from '../shared/validation/reaction/create.reaction.schema.js';
import { ReactionByBookOutputSchema, ReactionListOutputSchema } from '../shared/validation/reaction/reaction.schema.js';
import { UpdateReactionSchema } from '../shared/validation/reaction/update.reaction.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class CreateReaction extends createZodDto(CreateReactionSchema) {
}
export class UpdateReaction extends createZodDto(UpdateReactionSchema) {
}
export class ReactionListOutput extends createZodDto(ReactionListOutputSchema) {
}
export class ReactionByBookOutput extends createZodDto(ReactionByBookOutputSchema) {
}
//# sourceMappingURL=reaction.dto.js.map