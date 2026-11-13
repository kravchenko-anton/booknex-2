import { BadRequestException, type ArgumentMetadata, type PipeTransform } from '@nestjs/common'
import type { ZodTypeAny } from 'zod'

export function createZodDto<T extends ZodTypeAny>(schema: T) {
	class ZodDto {
		static readonly schema = schema
	}

	return ZodDto as unknown as new () => T['_output']
}

export class ZodValidationPipe implements PipeTransform {
	transform(value: unknown, metadata: ArgumentMetadata) {
		const schema = (metadata.metatype as { schema?: ZodTypeAny } | undefined)?.schema
		if (!schema) return value
		const result = schema.safeParse(value)
		if (!result.success) {
			throw new BadRequestException(result.error.flatten())
		}
		return result.data
	}
}
