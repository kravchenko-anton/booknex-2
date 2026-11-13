import type { ExecutionContext } from '@nestjs/common'
import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class OptionalJwtGuard extends AuthGuard('jwt') {
	override async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest<{
			headers?: { authorization?: string }
		}>()
		if (!request.headers?.authorization) return true
		try {
			const result = await super.canActivate(context)
			return Boolean(result)
		} catch {
			return true
		}
	}

	override handleRequest<TUser>(_err: Error | null, user: TUser): TUser | null {
		return user ?? null
	}
}
