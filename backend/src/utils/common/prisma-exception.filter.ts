import {
	Catch,
	HttpStatus,
	type ArgumentsHost
} from '@nestjs/common'
import { BaseExceptionFilter } from '@nestjs/core'
import type { HttpServer } from '@nestjs/common'
import { Prisma } from '../../generated/prisma/client.js'

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter extends BaseExceptionFilter {
	constructor(applicationRef?: HttpServer) {
		super(applicationRef)
	}

	override catch(
		exception: Prisma.PrismaClientKnownRequestError,
		host: ArgumentsHost
	) {
		const status =
			exception.code === 'P2025'
				? HttpStatus.NOT_FOUND
				: exception.code === 'P2002'
					? HttpStatus.CONFLICT
					: HttpStatus.BAD_REQUEST
		const response = host.switchToHttp().getResponse()
		response.status(status).json({
			statusCode: status,
			message: exception.message
		})
	}
}
