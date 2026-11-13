import * as Sentry from '@sentry/react-native'

export function trackMetric(
	name: string,
	value = 1,
	attributes?: object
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
		return
	}
	metrics.increment?.(name, value, attributes)
}
