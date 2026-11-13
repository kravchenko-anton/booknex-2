import { posthog } from '@/utils/posthog'
import * as Sentry from '@sentry/react-native'

export function trackMetric(
	name: string,
	value = 1,
	attributes?: Record<string, string | number | boolean | null | undefined>
) {
	const metrics = Sentry.metrics as {
		count?: (metricName: string, metricValue?: number, options?: object) => void
		increment?: (
			metricName: string,
			metricValue?: number,
			options?: object
		) => void
	}
	if (typeof metrics.count === 'function') {
		metrics.count(name, value, attributes)
	} else {
		metrics.increment?.(name, value, attributes)
	}

	posthog?.capture(name, {
		value,
		...attributes
	})
}
