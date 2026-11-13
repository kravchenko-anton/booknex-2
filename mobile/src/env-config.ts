import Constants from 'expo-constants'
import { z } from 'zod'

const environmentSchema = z.object({
	SENTRY_DNC: z.string().min(5),
	SERVER_URL: z.string().min(5)
})

const extra = Constants.expoConfig?.extra as
	| { sentryDsn?: string; serverUrl?: string }
	| undefined

export const env = environmentSchema.parse({
	SENTRY_DNC: extra?.sentryDsn ?? process.env.EXPO_PUBLIC_SENTRY_DNC,
	SERVER_URL: extra?.serverUrl ?? process.env.EXPO_PUBLIC_SERVER_URL
})
