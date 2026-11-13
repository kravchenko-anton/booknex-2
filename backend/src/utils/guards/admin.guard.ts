import {
	HttpStatus,
	Injectable,
	type CanActivate,
	type ExecutionContext
} from '@nestjs/common'
import { Role, type User } from '../../generated/prisma/client.js'
import { adminErrors } from '../../shared/errors.js'
import { serverError } from '../helpers/server-error.js'

@Injectable()
export class AdminGuard implements CanActivate {
	canActivate(context: ExecutionContext): boolean {
		const request = context.switchToHttp().getRequest<{ user: User }>()
		const user = request.user
		if (user.role !== Role.admin)
			throw serverError(HttpStatus.FORBIDDEN, adminErrors.notEnoughRights)
		return true
	}
}
