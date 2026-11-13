import { type ArgumentMetadata, type PipeTransform } from '@nestjs/common';
import type { ZodTypeAny } from 'zod';
export declare function createZodDto<T extends ZodTypeAny>(schema: T): new () => T["_output"];
export declare class ZodValidationPipe implements PipeTransform {
    transform(value: unknown, metadata: ArgumentMetadata): any;
}
