import { BadRequestException } from '@nestjs/common';
export function createZodDto(schema) {
    class ZodDto {
        static schema = schema;
    }
    return ZodDto;
}
export class ZodValidationPipe {
    transform(value, metadata) {
        const schema = metadata.metatype?.schema;
        if (!schema)
            return value;
        const result = schema.safeParse(value);
        if (!result.success) {
            throw new BadRequestException(result.error.flatten());
        }
        return result.data;
    }
}
//# sourceMappingURL=zod.js.map