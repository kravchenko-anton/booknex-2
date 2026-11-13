import { env } from '@/env-config'
import { registerAnalyticsErrorSink, reportError } from '@/utils/error-tracking'
import {
	isTrackingEnabled,
	setTrackingEnabledLocally
} from '@/utils/privacy-store'
import type { JsonType } from '@posthog/core'
import type { PostHogEventProperties } from '@posthog/core'
import * as Sentry from '@sentry/react-native'
import * as Application from 'expo-application'
import * as Localization from 'expo-localization'
import PostHog, { type PostHogCustomAppProperties } from 'posthog-react-native'
import { Platform } from 'react-native'

export type AuthProvider = 'google' | 'apple'
export type AuthFlowType = 'login' | 'register'

const EXCEPTION_DEDUP_WINDOW_MS = 800
const recentExceptionFingerprints = new Map<string, number>()

const SENSITIVE_PROPERTY_PATTERN =
	/token|secret|password|authorization|cookie|credential|socialid|idtoken|jwt|apikey/i

const sanitizeAnalyticsValue = (value: unknown, depth = 0): JsonType | undefined => {
	if (value === null) return null
	if (value === undefined) return undefined
	if (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return typeof value === 'string' && value.length > 500
			? `${value.slice(0, 500)}...`
			: value
	}
	if (value instanceof Date) return value.toISOString()
	if (depth >= 3) return String(value)
	if (Array.isArray(value)) {
		const cleaned = value
			.slice(0, 30)
			.map(item => sanitizeAnalyticsValue(item, depth + 1))
			.filter((item): item is JsonType => item !== undefined)
		return cleaned
	}
	if (typeof value === 'object') {
		const out: Record<string, JsonType> = {}
		for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
			if (SENSITIVE_PROPERTY_PATTERN.test(key)) continue
			const sanitized = sanitizeAnalyticsValue(entry, depth + 1)
			if (sanitized !== undefined) {
				out[key] = sanitized
			}
		}
		return out
	}
	return String(value)
}

export const sanitizeAnalyticsProperties = (
	properties?: Record<string, unknown>
): PostHogEventProperties | undefined => {
	if (!properties) return undefined
	const out: PostHogEventProperties = {}
	for (const [key, value] of Object.entries(properties)) {
		if (SENSITIVE_PROPERTY_PATTERN.test(key)) continue
		const sanitized = sanitizeAnalyticsValue(value)
		if (sanitized !== undefined) {
			out[key] = sanitized
		}
	}
	return Object.keys(out).length > 0 ? out : undefined
}

const getExceptionFingerprint = (properties: PostHogEventProperties): string | null => {
	const list = properties.$exception_list
	if (!Array.isArray(list) || list.length === 0) return null
	const first = list[0]
	if (!first || typeof first !== 'object') return null
	const entry = first as { type?: unknown; value?: unknown }
	const type = typeof entry.type === 'string' ? entry.type : 'Error'
	const value = typeof entry.value === 'string' ? entry.value : ''
	return `${type}:${value.slice(0, 200)}`
}

const cleanupExceptionDedup = (now: number) => {
	for (const [key, timestamp] of recentExceptionFingerprints.entries()) {
		if (now - timestamp > EXCEPTION_DEDUP_WINDOW_MS) {
			recentExceptionFingerprints.delete(key)
		}
	}
}

const redactSensitiveEventProperties = (properties: PostHogEventProperties) => {
	for (const key of Object.keys(properties)) {
		if (key.startsWith('$')) continue
		if (SENSITIVE_PROPERTY_PATTERN.test(key)) {
			delete properties[key]
		}
	}
}

const SCREEN_NAME_ALIASES: Record<string, string> = {
	FeaturedHome: 'Featured',
	SearchHome: 'Search',
	LibraryHome: 'Library',
	ProfileHome: 'Profile'
}

export const normalizeScreenName = (routeName: string): string =>
	SCREEN_NAME_ALIASES[routeName] ?? routeName

const extractScreenProperties = (
	routeName: string,
	params?: unknown
): PostHogEventProperties => {
	const screenName = normalizeScreenName(routeName)
	const props: PostHogEventProperties = {
		raw_route_name: routeName,
		screen_name: screenName
	}
	if (params && typeof params === 'object') {
		const record = params as Record<string, unknown>
		if (typeof record.slug === 'string' && record.slug.length > 0) {
			props.book_slug = record.slug
		}
		if (typeof record.id === 'string' && record.id.length > 0) {
			props.genre_id = record.id
		}
		if (typeof record.name === 'string' && record.name.length > 0) {
			props.genre_name = record.name
		}
	}
	return props
}

const resolveAppLanguage = (): string | null => {
	try {
		const locales = Localization.getLocales?.()
		const primary = locales?.[0]
		if (primary?.languageTag) return primary.languageTag
		if (primary?.languageCode) return primary.languageCode
	} catch {
		// Ignore localization lookup failures.
	}
	return null
}

const getAppEnvironment = () => (__DEV__ ? 'development' : 'production')

export const posthog =
	env.POSTHOG_API_KEY.length > 0
		? new PostHog(env.POSTHOG_API_KEY, {
				host: env.POSTHOG_HOST,
				personProfiles: 'always',
				captureAppLifecycleEvents: true,
				flushAt: 20,
				flushInterval: 10000,
				maxQueueSize: 1000,
				customAppProperties: (properties: PostHogCustomAppProperties) => ({
					...properties,
					app_environment: getAppEnvironment()
				}),
				errorTracking: {
					autocapture: {
						uncaughtExceptions: true,
						unhandledRejections: true,
						console: []
					},
					exceptionSteps: {
						enabled: true,
						maxBytes: 32768
					}
				},
				before_send: captureEvent => {
					if (!isTrackingEnabled()) return null
					const props = captureEvent.properties
					if (!props) return captureEvent

					redactSensitiveEventProperties(props)

					if (captureEvent.event === '$exception') {
						const now = Date.now()
						cleanupExceptionDedup(now)
						const fingerprint = getExceptionFingerprint(props)
						if (fingerprint) {
							const previousTs = recentExceptionFingerprints.get(fingerprint)
							if (
								previousTs !== undefined &&
								now - previousTs <= EXCEPTION_DEDUP_WINDOW_MS
							) {
								return null
							}
							recentExceptionFingerprints.set(fingerprint, now)
						}
					}

					return captureEvent
				}
			})
		: null

if (posthog) {
	if (!isTrackingEnabled()) {
		void posthog.optOut()
	}
	const language = resolveAppLanguage()
	if (language) {
		posthog.setAppLanguage(language)
	}

	void posthog.register({
		app_environment: getAppEnvironment(),
		platform: Platform.OS,
		is_authenticated: false
	})

	registerAnalyticsErrorSink({
		captureError: (record, resolvedError) => {
			if (!isTrackingEnabled()) return
			try {
				const errorObj =
					resolvedError ??
					Object.assign(new Error(record.message), {
						name: record.name,
						stack: record.stack
					})

				const additionalProperties: PostHogEventProperties = {
					$exception_level:
						record.level === 'fatal'
							? 'fatal'
							: record.level === 'warning'
								? 'warning'
								: 'error',
					error_id: record.id,
					error_level: record.level,
					error_scope: record.scope,
					error_name: record.name,
					error_message: record.message,
					...(record.screen ? { screen: record.screen } : {}),
					...(record.action ? { action: record.action } : {}),
					...(record.code ? { error_code: record.code } : {}),
					...(record.routeParams
						? { route_params: sanitizeAnalyticsValue(record.routeParams) }
						: {}),
					...(record.http?.method ? { http_method: record.http.method } : {}),
					...(record.http?.url ? { http_url: record.http.url } : {}),
					...(record.http?.status !== undefined
						? { http_status: record.http.status }
						: {}),
					...(record.http?.durationMs !== undefined
						? { http_duration_ms: record.http.durationMs }
						: {}),
					...(record.extra
						? { error_extra: sanitizeAnalyticsValue(record.extra) }
						: {})
				}

				posthog.captureException(errorObj, additionalProperties, {
					mechanism: {
						type: record.scope,
						handled: record.level !== 'fatal'
					}
				})

				if (record.level === 'error' || record.level === 'fatal') {
					posthog.setPersonProperties(
						{
							last_error_at: record.timestampIso,
							last_error_scope: record.scope,
							last_error_message: record.message.slice(0, 200),
							...(record.screen ? { last_error_screen: record.screen } : {}),
							...(record.code ? { last_error_code: record.code } : {})
						},
						undefined,
						false
					)
				}
			} catch {
				// Telemetry must never trigger error recursion.
			}
		},
		addBreadcrumb: (action, data) => {
			if (!isTrackingEnabled()) return
			try {
				posthog.addExceptionStep(
					action,
					sanitizeAnalyticsProperties(data) ?? undefined
				)
			} catch {
				// Telemetry must never throw.
			}
		}
	})
}

export function trackEvent(
	eventName: string,
	properties?: Record<string, unknown>
) {
	if (!posthog || !isTrackingEnabled()) return
	try {
		posthog.capture(eventName, sanitizeAnalyticsProperties(properties))
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-event',
			action: `Track PostHog event ${eventName}`,
			level: 'warning'
		})
	}
}

export function addAnalyticsBreadcrumb(
	message: string,
	properties?: Record<string, unknown>
) {
	if (!posthog || !isTrackingEnabled() || !message.trim()) return
	try {
		posthog.addExceptionStep(message, sanitizeAnalyticsProperties(properties))
	} catch {
		// Telemetry must never throw.
	}
}

export function trackScreen(routeName: string, params?: unknown) {
	if (!posthog || !isTrackingEnabled() || !routeName) return
	try {
		const screenName = normalizeScreenName(routeName)
		const props = extractScreenProperties(routeName, params)
		void posthog.screen(screenName, props)
		posthog.addExceptionStep(`Screen viewed: ${screenName}`, props)
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-screen',
			action: `Track screen ${routeName}`,
			level: 'warning'
		})
	}
}

export function registerSuperProperties(properties: Record<string, unknown>) {
	if (!posthog || !isTrackingEnabled()) return
	const cleaned = sanitizeAnalyticsProperties(properties)
	if (!cleaned) return
	try {
		void posthog.register(cleaned)
	} catch {
		// Ignore telemetry errors.
	}
}

export function syncPersonProperties(
	propertiesToSet?: Record<string, unknown>,
	propertiesToSetOnce?: Record<string, unknown>
) {
	if (!posthog || !isTrackingEnabled()) return
	const setProps = sanitizeAnalyticsProperties(propertiesToSet)
	const setOnceProps = sanitizeAnalyticsProperties(propertiesToSetOnce)
	if (!setProps && !setOnceProps) return
	try {
		posthog.setPersonProperties(setProps, setOnceProps, false)
	} catch {
		// Ignore telemetry errors.
	}
}

export interface IdentifyUserInput {
	id?: string | null
	email?: string | null
	role?: string | null
}

export interface IdentifyUserContext {
	authProvider?: AuthProvider | null
	authType?: AuthFlowType | null
}

export function identifyUser(
	user: IdentifyUserInput,
	context?: IdentifyUserContext
) {
	if (!isTrackingEnabled()) return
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
		const nowIso = new Date().toISOString()
		const setProps: Record<string, JsonType> = {
			email: user.email,
			is_authenticated: true,
			last_seen_at: nowIso,
			...(user.id ? { user_id: user.id } : {}),
			...(user.role ? { role: user.role } : {}),
			...(context?.authProvider ? { auth_provider: context.authProvider } : {}),
			...(context?.authType ? { last_auth_type: context.authType } : {}),
			...(Application.nativeApplicationVersion
				? { app_version: Application.nativeApplicationVersion }
				: {}),
			platform: Platform.OS
		}
		const setOnceProps: Record<string, JsonType> = {
			first_identified_at: nowIso,
			...(context?.authProvider
				? { initial_auth_provider: context.authProvider }
				: {}),
			...(Application.nativeApplicationVersion
				? { first_seen_app_version: Application.nativeApplicationVersion }
				: {}),
			first_seen_os: Platform.OS
		}

		posthog.identify(user.email, {
			$set: setProps,
			$set_once: setOnceProps
		})

		void posthog.register({
			is_authenticated: true,
			...(context?.authProvider ? { auth_provider: context.authProvider } : {})
		})
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-identify',
			action: 'Identify PostHog user',
			level: 'warning'
		})
	}
}

export function getPostHogTracingHeaders(): Record<string, string> {
	if (!posthog || !isTrackingEnabled()) return {}
	const headers: Record<string, string> = {}
	try {
		const distinctId = posthog.getDistinctId()
		const sessionId = posthog.getSessionId()
		if (distinctId) headers['X-POSTHOG-DISTINCT-ID'] = distinctId
		if (sessionId) headers['X-POSTHOG-SESSION-ID'] = sessionId
	} catch {
		// Ignore telemetry errors.
	}
	return headers
}

export async function flushAnalytics() {
	if (!posthog) return
	try {
		await posthog.flush()
	} catch {
		// Ignore flush errors when offline or backgrounded.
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
		if (posthog) {
			void posthog.unregister('auth_provider')
			posthog.reset()
			void posthog.register({
				app_environment: getAppEnvironment(),
				platform: Platform.OS,
				is_authenticated: false
			})
		}
	} catch (error) {
		reportError(error, {
			scope: 'analytics:posthog-reset',
			action: 'Reset PostHog user',
			level: 'warning'
		})
	}
}

/**
 * Applies the user's analytics & tracking preference on the device and
 * synchronizes PostHog / Sentry state immediately.
 */
export function applyTrackingPreference(enabled: boolean) {
	setTrackingEnabledLocally(enabled)
	if (!enabled) {
		resetAnalytics()
		try {
			void posthog?.optOut()
		} catch {
			// Ignore opt-out errors.
		}
		return
	}
	try {
		void posthog?.optIn()
	} catch {
		// Ignore opt-in errors.
	}
}
