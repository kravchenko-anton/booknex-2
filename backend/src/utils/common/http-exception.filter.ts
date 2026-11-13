import {
	Catch,
	HttpException,
	type ArgumentsHost,
	type ExceptionFilter
} from '@nestjs/common'
import type { Request, Response } from 'express'
import type { PosthogService } from '../../posthog/posthog.service.js'
import { isRequestTrackingSuppressed } from '../../posthog/tracking-context.js'
import { getTimeDate } from '../../shared/utils/index.js'

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
	constructor(private readonly posthog?: PosthogService) {}

	catch(exception: HttpException, host: ArgumentsHost) {
		const context = host.switchToHttp()
		const response = context.getResponse<Response>()
		const request = context.getRequest<Request>()
		const status = exception.getStatus()

		if (this.posthog && !isRequestTrackingSuppressed(request)) {
			const headerDistinctId = request.headers['x-posthog-distinct-id']
			const userEmail = (request as Request & { user?: { email?: string } })
				.user?.email
			const distinctId =
				userEmail ||
				(typeof headerDistinctId === 'string' ? headerDistinctId : undefined)

			this.posthog.capture({
				distinctId,
				event: 'api_error',
				properties: {
					status_code: status,
					method: request.method,
					path: request.url,
					error_message: exception.message,
					is_auth_error: status === 401
				}
			})
		}

		response.status(status).json({
			statusCode: status,
			timestamp: getTimeDate().toISOString(),
			path: request.url,
			message: exception.message
		})
	}
}
