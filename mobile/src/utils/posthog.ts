import { env } from '@/env-config'
import PostHog from 'posthog-react-native'

export const posthog =
	env.POSTHOG_API_KEY.length > 0
		? new PostHog(env.POSTHOG_API_KEY, {
				host: env.POSTHOG_HOST,
				captureAppLifecycleEvents: true
			})
		: null

export function identifyUser(user: { email?: string | null; role?: string | null }) {
	if (!posthog || !user.email) return
	posthog.identify(user.email, {
		email: user.email,
		...(user.role ? { role: user.role } : {})
	})
}

export function resetAnalytics() {
	posthog?.reset()
}
