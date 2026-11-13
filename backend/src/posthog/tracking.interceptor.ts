import type {
	CallHandler,
	ExecutionContext,
	NestInterceptor
} from '@nestjs/common'
import type { NextFunction, Request, Response } from 'express'
import type { Observable } from 'rxjs'
import { PostHogInterceptor } from 'posthog-node/nestjs'
import type { PostHog } from 'posthog-node'
import {
	hasOptOutHeaders,
	isRequestTrackingSuppressed,
	isTrackingSuppressed,
	runWithTrackingContext,
	suppressTrackingInContext
} from './tracking-context.js'

/**
 * Express middleware that opens a tracking context for every request.
 * Opt-out headers (`X-Tracking-Enabled`, `DNT`, `Sec-GPC`) suppress tracking
 * before any guard or handler runs.
 */
export const trackingContextMiddleware = (
	request: Request,
	_response: Response,
	next: NextFunction
) => runWithTrackingContext(hasOptOutHeaders(request.headers), next)

/**
 * Global interceptor (runs after auth guards). Suppresses tracking for users
 * who disabled analytics and only forwards to PostHog's request interceptor
 * when tracking is allowed.
 */
export class TrackingAwareInterceptor implements NestInterceptor {
	private readonly posthogInterceptor: PostHogInterceptor | null

	constructor(client: PostHog | null) {
		this.posthogInterceptor = client
			? new PostHogInterceptor(client, {
					captureExceptions: { minStatusToCapture: 500 },
					getDistinctId: (request: { user?: { email?: string } }) =>
						request?.user?.email
				})
			: null
	}

	intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
		const request = context.switchToHttp().getRequest<Request>()
		if (isRequestTrackingSuppressed(request)) suppressTrackingInContext()
		if (!this.posthogInterceptor || isTrackingSuppressed()) return next.handle()
		return this.posthogInterceptor.intercept(context, next)
	}
}
