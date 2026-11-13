import Constants from 'expo-constants'
import { z } from 'zod'

const environmentSchema = z.object({
	SENTRY_DNC: z.string().min(5),
	SERVER_URL: z.string().min(5),
	GOOGLE_WEB_CLIENT_ID: z.string().min(5),
	GOOGLE_IOS_CLIENT_ID: z
		.string()
		.optional()
		.transform(value => (value && value.length >= 5 ? value : undefined)),
	POSTHOG_API_KEY: z.string().default(''),
	POSTHOG_HOST: z.string().default('https://us.i.posthog.com')
})

const extra = Constants.expoConfig?.extra as
	| {
			sentryDsn?: string
			serverUrl?: string
			googleWebClientId?: string
			googleIosClientId?: string
			posthogApiKey?: string
			posthogHost?: string
	  }
	| undefined

const trimEnv = (value: string | undefined) => value?.trim()

const rawIosClientId = trimEnv(
	extra?.googleIosClientId ??
		process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ??
		process.env.GOOGLE_IOS_CLIENT_ID
)

export const env = environmentSchema.parse({
	SENTRY_DNC: trimEnv(
		process.env.EXPO_PUBLIC_SENTRY_DNC ??
			extra?.sentryDsn ??
			process.env.SENTRY_DNC
	),
	SERVER_URL: trimEnv(
		process.env.EXPO_PUBLIC_SERVER_URL ??
			extra?.serverUrl ??
			process.env.SERVER_URL
	),
	GOOGLE_WEB_CLIENT_ID: trimEnv(
		process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ??
			extra?.googleWebClientId ??
			process.env.GOOGLE_WEB_CLIENT_ID
	),
	GOOGLE_IOS_CLIENT_ID: rawIosClientId || undefined,
	POSTHOG_API_KEY:
		trimEnv(
			process.env.EXPO_PUBLIC_POSTHOG_API_KEY ??
				extra?.posthogApiKey ??
				process.env.POSTHOG_API_KEY
		) ?? '',
	POSTHOG_HOST:
		trimEnv(
			process.env.EXPO_PUBLIC_POSTHOG_HOST ??
				extra?.posthogHost ??
				process.env.POSTHOG_HOST
		) ?? 'https://us.i.posthog.com'
})
