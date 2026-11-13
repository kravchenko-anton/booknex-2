import { env } from '@/env-config'
import { registerAnalyticsErrorSink, reportError } from '@/utils/error-tracking'
import * as Sentry from '@sentry/react-native'
import PostHog from 'posthog-react-native'

export const posthog =
	env.POSTHOG_API_KEY.length > 0
		? new PostHog(env.POSTHOG_API_KEY, {
				host: env.POSTHOG_HOST,
				captureAppLifecycleEvents: true
			})
		: null

if (posthog) {
	registerAnalyticsErrorSink({
		captureError: record => {
			posthog.capture('action_error', {
				error_id: record.id,
				level: record.level,
				scope: record.scope,
				...(record.screen ? { screen: record.screen } : {}),
				...(record.action ? { action: record.action } : {}),
				...(record.code ? { code: record.code } : {}),
				error_name: record.name,
				message: record.message,
				...(record.http?.method ? { http_method: record.http.method } : {}),
				...(record.http?.url ? { http_url: record.http.url } : {}),
				...(record.http?.status !== undefined
					? { http_status: record.http.status }
					: {})
			})
		},
		addBreadcrumb: (action, data) => {
			posthog.capture('user_action', {
				action,
				...data
			})
		}
	})
}

export function identifyUser(user: { email?: string | null; role?: string | null }) {
	if (env.SENTRY_DNC && user.email) {
		try {
			Sentry.setUser({
				email: user.email,
				...(user.role ? { role: user.role } : {})
			})
		} catch (error) {
			reportError(error, {
				scope: 'analytics:sentry-identify',
				action: 'Set Sentry user',
				level: 'warning'
			})
		}
	}

	if (!posthog || !user.email) return
	try {
		posthog.identify(user.email, {
			email: user.email,
			...(user.role ? { role: user.role } : {})
		})
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-identify',
			action: 'Identify PostHog user',
			level: 'warning'
		})
	}
}

export function resetAnalytics() {
	if (env.SENTRY_DNC) {
		try {
			Sentry.setUser(null)
		} catch (error) {
			reportError(error, {
				scope: 'analytics:sentry-reset',
				action: 'Reset Sentry user',
				level: 'warning'
			})
		}
	}

	try {
		posthog?.reset()
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-reset',
			action: 'Reset PostHog user',
			level: 'warning'
		})
	}
}
