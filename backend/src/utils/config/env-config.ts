/* eslint-disable */
import { z } from 'zod'

export const envConfigSchema = z.object({
	JWT_SECRET: z.string(),
	DATABASE_URL: z.string(),
	GOOGLE_CLIENT_ID: z.string().transform(v => v.trim()),
	GOOGLE_CLIENT_SECRET: z.string().transform(v => v.trim()),
	GOOGLE_IOS_CLIENT_ID: z
		.string()
		.optional()
		.transform(v => v?.trim() || undefined),
	GOOGLE_ANDROID_CLIENT_ID: z
		.string()
		.optional()
		.transform(v => v?.trim() || undefined),
	APPLE_CLIENT_ID: z
		.string()
		.default('com.booknex.app')
		.transform(v => v.trim()),
	/** Sign in with Apple REST API credentials (token exchange & revocation). */
	APPLE_TEAM_ID: z
		.string()
		.optional()
		.transform(v => v?.trim() || undefined),
	APPLE_KEY_ID: z
		.string()
		.optional()
		.transform(v => v?.trim() || undefined),
	APPLE_PRIVATE_KEY: z
		.string()
		.optional()
		.transform(v => v?.trim().replaceAll(String.raw`\n`, '\n') || undefined),
	NODE_ENV: z.string(),
	SENTRY_DSN: z.string(),
	MAX_UPLOAD_SIZE: z.string().transform(v => parseInt(v)),
	PORT: z.string().transform(v => parseInt(v)),
	SERVER_URL: z.string(),
	STORAGE_URL: z.string(),
	STORAGE_PATH: z.string().min(1),
	LIBRETRANSLATE_URL: z
		.string()
		.url()
		.default('https://libretranslate.com'),
	LIBRETRANSLATE_API_KEY: z.string().optional(),
	POSTHOG_API_KEY: z
		.string()
		.optional()
		.transform(v => v?.trim() || undefined),
	POSTHOG_HOST: z
		.string()
		.url()
		.default('https://us.i.posthog.com')
})

export type EnvConfig = z.infer<typeof envConfigSchema>
