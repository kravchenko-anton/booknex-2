import { env } from '@/env-config'
import { reportError } from '@/utils/error-tracking'
import { posthog, sanitizeAnalyticsProperties } from '@/utils/posthog'
import { isTrackingEnabled } from '@/utils/privacy-store'
import * as Sentry from '@sentry/react-native'

type MetricAttributes = Record<string, unknown>

interface TrackMetricOptions {
	skipPostHog?: boolean
}

const sanitizeMetricAttributes = (
	attributes?: MetricAttributes
): Record<string, string | number | boolean> | undefined => {
	if (!attributes) return undefined
	const cleaned: Record<string, string | number | boolean> = {}
	for (const [key, value] of Object.entries(attributes)) {
		if (
			typeof value === 'string' ||
			typeof value === 'number' ||
			typeof value === 'boolean'
		) {
			cleaned[key] = value
		}
	}
	return Object.keys(cleaned).length > 0 ? cleaned : undefined
}

export function trackMetric(
	name: string,
	value = 1,
	attributes?: MetricAttributes,
	options?: TrackMetricOptions
) {
	if (!isTrackingEnabled()) return
	const cleanedSentryAttributes = sanitizeMetricAttributes(attributes)

	if (env.SENTRY_DNC) {
		try {
			const metrics = Sentry.metrics as
				| {
						count?: (
							metricName: string,
							metricValue?: number,
							opts?: {
								attributes?: Record<string, string | number | boolean>
							}
						) => void
						increment?: (
							metricName: string,
							metricValue?: number,
							opts?: {
								attributes?: Record<string, string | number | boolean>
							}
						) => void
				  }
				| undefined
			const sentryOptions = cleanedSentryAttributes
				? { attributes: cleanedSentryAttributes }
				: undefined
			if (typeof metrics?.count === 'function') {
				metrics.count(name, value, sentryOptions)
			} else if (typeof metrics?.increment === 'function') {
				metrics.increment(name, value, sentryOptions)
			}
		} catch (error) {
			reportError(error, {
				scope: 'analytics:sentry-metric',
				action: `Track Sentry metric ${name}`,
				level: 'warning'
			})
		}
	}

	if (options?.skipPostHog || !posthog) return

	try {
		posthog.capture(name, {
			value,
			...sanitizeAnalyticsProperties(attributes)
		})
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-metric',
			action: `Track PostHog event ${name}`,
			level: 'warning'
		})
	}
}
