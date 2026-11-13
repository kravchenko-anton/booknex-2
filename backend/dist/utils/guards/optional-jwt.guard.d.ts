import type { ExecutionContext } from '@nestjs/common';
declare const OptionalJwtGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class OptionalJwtGuard extends OptionalJwtGuard_base {
    canActivate(context: ExecutionContext): Promise<boolean>;
    handleRequest<TUser>(_err: Error | null, user: TUser): TUser | null;
}
export {};
