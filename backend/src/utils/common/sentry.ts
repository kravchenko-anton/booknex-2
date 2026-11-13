import { Catch, type ArgumentsHost } from '@nestjs/common'
import { BaseExceptionFilter } from '@nestjs/core'
import * as Sentry from '@sentry/node'
import {
	isRequestTrackingSuppressed,
	isTrackingSuppressed
} from '../../posthog/tracking-context.js'

@Catch()
export class SentryFilter extends BaseExceptionFilter {
	override catch(exception: unknown, host: ArgumentsHost) {
		const request = host.switchToHttp().getRequest<
			Parameters<typeof isRequestTrackingSuppressed>[0]
		>()
		if (!isTrackingSuppressed() && !isRequestTrackingSuppressed(request)) {
			Sentry.captureException(exception)
		}
		super.catch(exception, host)
	}
}
