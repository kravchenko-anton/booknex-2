import { createZodDto } from '../utils/validation/zod.js';
import { extendZodWithOpenApi } from '@anatine/zod-openapi';
import { AuthOutputSchema, AuthSchema, GoogleAuthSchema, RefreshSchema } from '../shared/validation/auth/auth.schema.js';
import { z } from 'zod';
extendZodWithOpenApi(z);
export class AuthOutput extends createZodDto(AuthOutputSchema) {
}
export class GoogleAuthDto extends createZodDto(GoogleAuthSchema) {
}
export class RefreshDto extends createZodDto(RefreshSchema) {
}
export class AuthDto extends createZodDto(AuthSchema) {
}
//# sourceMappingURL=auth.dto.js.map