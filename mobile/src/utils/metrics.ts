import { env } from '@/env-config'
import { reportError } from '@/utils/error-tracking'
import { posthog } from '@/utils/posthog'
import * as Sentry from '@sentry/react-native'

type MetricAttributes = Record<
	string,
	string | number | boolean | null | undefined
>

const sanitizeMetricAttributes = (
	attributes?: MetricAttributes
): Record<string, string | number | boolean> | undefined => {
	if (!attributes) return undefined
	const cleaned: Record<string, string | number | boolean> = {}
	for (const [key, value] of Object.entries(attributes)) {
		if (value !== null && value !== undefined) {
			cleaned[key] = value
		}
	}
	return Object.keys(cleaned).length > 0 ? cleaned : undefined
}

export function trackMetric(
	name: string,
	value = 1,
	attributes?: MetricAttributes
) {
	const cleanedAttributes = sanitizeMetricAttributes(attributes)

	if (env.SENTRY_DNC) {
		try {
			const metrics = Sentry.metrics as
				| {
						count?: (
							metricName: string,
							metricValue?: number,
							options?: {
								attributes?: Record<string, string | number | boolean>
							}
						) => void
						increment?: (
							metricName: string,
							metricValue?: number,
							options?: {
								attributes?: Record<string, string | number | boolean>
							}
						) => void
				  }
				| undefined
			const options = cleanedAttributes
				? { attributes: cleanedAttributes }
				: undefined
			if (typeof metrics?.count === 'function') {
				metrics.count(name, value, options)
			} else if (typeof metrics?.increment === 'function') {
				metrics.increment(name, value, options)
			}
		} catch (error) {
			reportError(error, {
				scope: 'analytics:sentry-metric',
				action: `Track Sentry metric ${name}`,
				level: 'warning'
			})
		}
	}

	try {
		posthog?.capture(name, {
			value,
			...cleanedAttributes
		})
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-metric',
			action: `Track PostHog event ${name}`,
			level: 'warning'
		})
	}
}
