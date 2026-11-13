import { applyDecorators, UseGuards } from '@nestjs/common'
import { AdminGuard } from '../../utils/guards/admin.guard.js'
import { JwtGuard } from '../../utils/guards/jwt.guard.js'

export const Auth = (role: 'admin' | 'user' = 'user') =>
	applyDecorators(
		role === 'admin' ? UseGuards(JwtGuard, AdminGuard) : UseGuards(JwtGuard)
	)
