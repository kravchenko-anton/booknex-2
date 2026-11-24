import { env } from '@/env-config'
import { globalErrors } from '@/shared/errors'
import { isTrackingEnabled } from '@/utils/privacy-store'
import * as Sentry from '@sentry/react-native'
import { MutationCache, QueryCache } from '@tanstack/react-query'
import { isAxiosError } from 'axios'

export type ErrorLevel = 'error' | 'warning' | 'fatal'

export interface HttpErrorDetails {
	method?: string
	url?: string
	baseURL?: string
	status?: number
	statusText?: string
	durationMs?: number
	responseData?: unknown
	code?: string
}

export interface ErrorReportContext {
	scope: string
	action?: string
	screen?: string
	level?: ErrorLevel
	code?: string
	extra?: Record<string, unknown>
	http?: HttpErrorDetails
	tags?: Record<string, string | number | boolean | undefined>
	fingerprint?: string[]
	silent?: boolean
	skipSentry?: boolean
}

export interface TrackedErrorRecord {
	id: string
	timestampIso: string
	timestampLocal: string
	level: ErrorLevel
	scope: string
	action?: string
	screen?: string
	routeParams?: unknown
	code?: string
	name: string
	message: string
	stack?: string
	http?: HttpErrorDetails
	extra?: Record<string, unknown>
}

interface AnalyticsErrorSink {
	captureError: (record: TrackedErrorRecord, resolvedError?: Error) => void
	addBreadcrumb: (action: string, data?: Record<string, unknown>) => void
}

const MAX_RECENT_ERRORS = 50
const PRIMITIVE_DEDUP_WINDOW_MS = 1500
const TOAST_DEDUP_WINDOW_MS = 2000
const RECENT_ACTION_TTL_MS = 15000
const MAX_STRING_LENGTH = 1000
const SENSITIVE_KEY_PATTERN =
	/token|secret|password|authorization|cookie|credential|socialid|idtoken|jwt|apikey/i
const JWT_PATTERN = /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/

const httpDetailsMap = new WeakMap<object, HttpErrorDetails>()
const reportedErrorObjects = new WeakSet<object>()
const toastedErrorObjects = new WeakSet<object>()
const pendingFallbackTimers = new WeakMap<
	object,
	ReturnType<typeof setTimeout>
>()
const recentPrimitiveReports = new Map<string, number>()
const recentToastMessages = new Map<string, number>()
const recentErrors: TrackedErrorRecord[] = []

let currentScreen: string | undefined
let currentRouteParams: unknown
let lastUserAction:
	| { label: string; screen?: string; timestamp: number }
	| undefined
let analyticsSink: AnalyticsErrorSink | null = null
let globalHandlersInstalled = false
let recordSequence = 0

export const registerAnalyticsErrorSink = (sink: AnalyticsErrorSink | null) => {
	analyticsSink = sink
}

export const setCurrentScreen = (screen?: string, params?: unknown) => {
	currentScreen = screen
	currentRouteParams = params ? sanitizeValue(params) : undefined
}

export const getCurrentScreen = () => currentScreen

export const trackUserAction = (
	action: string,
	extra?: Record<string, unknown>
) => {
	lastUserAction = {
		label: action,
		screen: currentScreen,
		timestamp: Date.now()
	}

	const sanitizedExtra = extra
		? (sanitizeValue(extra) as Record<string, unknown>)
		: undefined

	if (env.SENTRY_DNC && isTrackingEnabled()) {
		try {
			Sentry.addBreadcrumb({
				category: 'ui.action',
				message: action,
				level: 'info',
				data: {
					...(currentScreen ? { screen: currentScreen } : {}),
					...(sanitizedExtra ?? {})
				}
			})
		} catch {
			// Telemetry must never break user flows.
		}
	}

	try {
		analyticsSink?.addBreadcrumb(action, {
			...(currentScreen ? { screen: currentScreen } : {}),
			...(sanitizedExtra ?? {})
		})
	} catch {
		// Telemetry must never break user flows.
	}
}

export const getRecentErrors = (): readonly TrackedErrorRecord[] =>
	recentErrors

export const clearRecentErrors = () => {
	recentErrors.length = 0
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value)

const formatLocalTimestamp = (date: Date) => {
	const pad = (value: number, width = 2) => String(value).padStart(width, '0')
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`
}

const redactString = (value: string): string => {
	if (JWT_PATTERN.test(value)) {
		return `[REDACTED_JWT len=${value.length}]`
	}
	if (value.length > MAX_STRING_LENGTH) {
		return `${value.slice(0, MAX_STRING_LENGTH)}... [truncated ${value.length - MAX_STRING_LENGTH} chars]`
	}
	return value
}

export const sanitizeValue = (
	value: unknown,
	depth = 0,
	seen = new WeakSet<object>()
): unknown => {
	if (value === null || value === undefined) return value
	if (typeof value === 'string') return redactString(value)
	if (typeof value === 'number' || typeof value === 'boolean') return value
	if (typeof value === 'bigint') return value.toString()
	if (typeof value === 'function') return '[Function]'
	if (typeof value === 'symbol') return value.toString()

	if (value instanceof Error) {
		return {
			name: value.name,
			message: redactString(value.message),
			...((value as { code?: unknown }).code
				? { code: (value as { code?: unknown }).code }
				: {})
		}
	}

	if (typeof value !== 'object') return String(value)
	if (seen.has(value)) return '[Circular]'
	if (depth >= 4) return '[MaxDepth]'

	seen.add(value)

	if (Array.isArray(value)) {
		const slice = value
			.slice(0, 20)
			.map(item => sanitizeValue(item, depth + 1, seen))
		if (value.length > 20) {
			slice.push(`[+${value.length - 20} more items]`)
		}
		return slice
	}

	const entries = Object.entries(value as Record<string, unknown>)
	const result: Record<string, unknown> = {}
	for (const [key, item] of entries.slice(0, 30)) {
		if (SENSITIVE_KEY_PATTERN.test(key)) {
			const len = typeof item === 'string' ? ` len=${item.length}` : ''
			result[key] = `[REDACTED${len}]`
		} else {
			result[key] = sanitizeValue(item, depth + 1, seen)
		}
	}
	if (entries.length > 30) {
		result.__truncatedKeys = entries.length - 30
	}
	return result
}

export const enrichHttpError = (
	error: unknown,
	details: HttpErrorDetails
) => {
	if (typeof error !== 'object' || error === null) return
	const existing = httpDetailsMap.get(error) ?? {}
	httpDetailsMap.set(error, {
		...existing,
		...details,
		...(details.responseData !== undefined
			? { responseData: sanitizeValue(details.responseData) }
			: {})
	})
}

export const getHttpErrorDetails = (
	error: unknown
): HttpErrorDetails | undefined => {
	if (typeof error === 'object' && error !== null) {
		const mapped = httpDetailsMap.get(error)
		if (mapped) return mapped
	}

	if (isAxiosError(error)) {
		return {
			method: error.config?.method?.toUpperCase(),
			url: error.config?.url,
			baseURL: error.config?.baseURL,
			status: error.response?.status,
			statusText: error.response?.statusText,
			code: error.code,
			...(error.response?.data !== undefined
				? { responseData: sanitizeValue(error.response.data) }
				: {})
		}
	}

	return undefined
}

const extractCode = (
	error: unknown,
	http?: HttpErrorDetails,
	contextCode?: string
): string | undefined => {
	if (contextCode) return contextCode
	if (isRecord(error) && error.code !== undefined && error.code !== null) {
		return String(error.code)
	}
	if (http?.code) return http.code
	if (http?.status !== undefined) return `HTTP_${http.status}`
	return undefined
}

const extractServerMessage = (responseData: unknown): string | undefined => {
	if (typeof responseData === 'string' && responseData.trim()) {
		return responseData.trim()
	}
	if (isRecord(responseData)) {
		const msg = responseData.message
		if (Array.isArray(msg) && msg.length > 0) {
			return String(msg[0])
		}
		if (typeof msg === 'string' && msg.trim()) {
			return msg.trim()
		}
	}
	return undefined
}

const extractNameAndMessage = (
	error: unknown,
	http?: HttpErrorDetails
): { name: string; message: string; stack?: string } => {
	if (error instanceof Error) {
		const serverMsg = extractServerMessage(http?.responseData)
		const baseMsg = error.message || error.name || globalErrors.somethingWrong
		const message =
			serverMsg && serverMsg !== baseMsg
				? `${baseMsg} (${serverMsg})`
				: baseMsg
		return {
			name: error.name || 'Error',
			message: redactString(message),
			stack: error.stack
		}
	}

	if (typeof error === 'string') {
		return { name: 'Error', message: redactString(error) }
	}

	const serverMsg = extractServerMessage(http?.responseData)
	if (serverMsg) {
		return { name: 'HttpError', message: redactString(serverMsg) }
	}

	if (isRecord(error) && typeof error.message === 'string') {
		return {
			name: typeof error.name === 'string' ? error.name : 'Error',
			message: redactString(error.message),
			stack: typeof error.stack === 'string' ? error.stack : undefined
		}
	}

	try {
		return {
			name: 'UnknownError',
			message: redactString(JSON.stringify(sanitizeValue(error)) ?? String(error))
		}
	} catch {
		return { name: 'UnknownError', message: String(error) }
	}
}

const toSentryError = (error: unknown, record: TrackedErrorRecord): Error => {
	if (error instanceof Error) return error
	const wrapped = new Error(`[${record.scope}] ${record.message}`)
	wrapped.name = record.name
	if (record.stack) wrapped.stack = record.stack
	return wrapped
}

const cleanupMap = (map: Map<string, number>, ttlMs: number, now: number) => {
	for (const [key, ts] of map.entries()) {
		if (now - ts > ttlMs) map.delete(key)
	}
}

export const wasErrorReported = (error: unknown): boolean => {
	if (typeof error === 'object' && error !== null) {
		return reportedErrorObjects.has(error)
	}
	return false
}

export const markErrorHandled = (error: unknown) => {
	if (typeof error !== 'object' || error === null) return
	reportedErrorObjects.add(error)
	const timer = pendingFallbackTimers.get(error)
	if (timer) {
		clearTimeout(timer)
		pendingFallbackTimers.delete(error)
	}
}

export const markErrorToasted = (error: unknown, renderedMessage?: string) => {
	if (typeof error === 'object' && error !== null) {
		toastedErrorObjects.add(error)
	}
	if (renderedMessage) {
		const now = Date.now()
		cleanupMap(recentToastMessages, TOAST_DEDUP_WINDOW_MS, now)
		recentToastMessages.set(renderedMessage, now)
	}
}

export const wasErrorToasted = (
	error: unknown,
	renderedMessage?: string
): boolean => {
	if (typeof error === 'object' && error !== null && toastedErrorObjects.has(error)) {
		return true
	}
	if (renderedMessage) {
		const now = Date.now()
		cleanupMap(recentToastMessages, TOAST_DEDUP_WINDOW_MS, now)
		return recentToastMessages.has(renderedMessage)
	}
	return false
}

const formatJsonLine = (value: unknown): string => {
	try {
		return JSON.stringify(value)
	} catch {
		return String(value)
	}
}

const printDevError = (record: TrackedErrorRecord) => {
	if (!__DEV__) return

	const icon =
		record.level === 'fatal' ? '💥' : record.level === 'warning' ? '⚠️' : '❌'
	const headerLabel = record.level.toUpperCase()
	const whereParts: string[] = []
	if (record.screen) whereParts.push(`Screen: ${record.screen}`)
	whereParts.push(`Scope: ${record.scope}`)
	if (record.http?.method || record.http?.url) {
		const endpoint = [record.http.method, record.http.url]
			.filter(Boolean)
			.join(' ')
		const statusPart =
			record.http.status !== undefined ? `HTTP ${record.http.status}` : 'NO_RESPONSE'
		const timingPart =
			record.http.durationMs !== undefined
				? `, ${record.http.durationMs}ms`
				: ''
		whereParts.push(`${endpoint} (${statusPart}${timingPart})`)
	}

	const lines: string[] = [
		'',
		'════════════════════════════════════════════════════════════',
		`${icon} [Booknext ${headerLabel}] ${record.id} | ${record.scope}`,
		`├─ When:    ${record.timestampLocal} (${record.timestampIso})`,
		`├─ Where:   ${whereParts.join(' | ')}`
	]

	if (record.action) {
		lines.push(`├─ Action:  ${record.action}`)
	}
	if (record.code) {
		lines.push(`├─ Code:    ${record.code}`)
	}
	lines.push(`├─ Error:   ${record.name}: ${record.message}`)
	if (record.http?.responseData !== undefined) {
		lines.push(`├─ Server:  ${formatJsonLine(record.http.responseData)}`)
	}
	if (record.routeParams !== undefined) {
		lines.push(`├─ Params:  ${formatJsonLine(record.routeParams)}`)
	}
	if (record.extra && Object.keys(record.extra).length > 0) {
		lines.push(`├─ Extra:   ${formatJsonLine(record.extra)}`)
	}
	if (record.stack) {
		const trimmedStack = record.stack
			.split('\n')
			.slice(0, 10)
			.map(line => `│   ${line.trimEnd()}`)
			.join('\n')
		lines.push('└─ Stack:')
		lines.push(trimmedStack)
	} else {
		lines[lines.length - 1] = lines[lines.length - 1].replace('├─', '└─')
	}
	lines.push('════════════════════════════════════════════════════════════')

	const formatted = lines.join('\n')
	if (record.level === 'warning') {
		console.warn(formatted)
	} else {
		console.error(formatted)
	}
}

export const reportError = (
	error: unknown,
	context: ErrorReportContext
): TrackedErrorRecord | null => {
	const now = Date.now()
	if (typeof error === 'object' && error !== null) {
		if (reportedErrorObjects.has(error)) {
			return null
		}
		reportedErrorObjects.add(error)
		const timer = pendingFallbackTimers.get(error)
		if (timer) {
			clearTimeout(timer)
			pendingFallbackTimers.delete(error)
		}
	}

	const http = context.http ?? getHttpErrorDetails(error)
	const { name, message, stack } = extractNameAndMessage(error, http)

	if (typeof error !== 'object' || error === null) {
		cleanupMap(recentPrimitiveReports, PRIMITIVE_DEDUP_WINDOW_MS, now)
		const dedupKey = `${context.scope}:${message}`
		if (recentPrimitiveReports.has(dedupKey)) {
			return null
		}
		recentPrimitiveReports.set(dedupKey, now)
	}

	const date = new Date(now)
	const recentAction =
		lastUserAction && now - lastUserAction.timestamp <= RECENT_ACTION_TTL_MS
			? lastUserAction.label
			: undefined

	recordSequence += 1
	const record: TrackedErrorRecord = {
		id: `ERR-${recordSequence}`,
		timestampIso: date.toISOString(),
		timestampLocal: formatLocalTimestamp(date),
		level: context.level ?? 'error',
		scope: context.scope,
		action: context.action ?? recentAction,
		screen: context.screen ?? currentScreen,
		routeParams: currentRouteParams,
		code: extractCode(error, http, context.code),
		name,
		message,
		stack,
		http,
		extra: context.extra
			? (sanitizeValue(context.extra) as Record<string, unknown>)
			: undefined
	}

	recentErrors.unshift(record)
	if (recentErrors.length > MAX_RECENT_ERRORS) {
		recentErrors.length = MAX_RECENT_ERRORS
	}

	if (!context.silent) {
		printDevError(record)
	}

	const resolvedError = toSentryError(error, record)

	if (env.SENTRY_DNC && !context.skipSentry && isTrackingEnabled()) {
		try {
			Sentry.withScope(scope => {
				scope.setLevel(record.level)
				scope.setTag('error.scope', record.scope)
				if (record.screen) scope.setTag('screen', record.screen)
				if (record.action) scope.setTag('user.action', record.action)
				if (record.code) scope.setTag('error.code', record.code)
				if (record.http?.status !== undefined) {
					scope.setTag('http.status', String(record.http.status))
				}
				if (record.http?.url) {
					scope.setTag('http.url', record.http.url)
				}
				if (context.tags) {
					for (const [tagKey, tagVal] of Object.entries(context.tags)) {
						if (tagVal !== undefined) scope.setTag(tagKey, String(tagVal))
					}
				}
				if (context.fingerprint) {
					scope.setFingerprint(context.fingerprint)
				}
				scope.setContext('error_tracking', {
					id: record.id,
					when: record.timestampIso,
					scope: record.scope,
					action: record.action,
					screen: record.screen,
					routeParams: record.routeParams,
					http: record.http,
					extra: record.extra
				})
				Sentry.captureException(resolvedError)
			})
		} catch {
			// Telemetry must never break user flows.
		}
	}

	try {
		analyticsSink?.captureError(record, resolvedError)
	} catch {
		// Telemetry must never break user flows.
	}

	return record
}

export const scheduleFallbackErrorReport = (
	error: unknown,
	context: ErrorReportContext,
	onFallbackToast?: (err: unknown) => void
) => {
	if (typeof error !== 'object' || error === null) {
		const record = reportError(error, context)
		if (record && onFallbackToast && !wasErrorToasted(error, record.message)) {
			onFallbackToast(error)
		}
		return
	}

	if (reportedErrorObjects.has(error) || pendingFallbackTimers.has(error)) {
		return
	}

	const timer = setTimeout(() => {
		pendingFallbackTimers.delete(error)
		const record = reportedErrorObjects.has(error)
			? null
			: reportError(error, context)
		if (onFallbackToast && !wasErrorToasted(error, record?.message)) {
			onFallbackToast(error)
		}
	}, 0)

	pendingFallbackTimers.set(error, timer)
}

export const runTrackedAction = async <T>(
	context: ErrorReportContext,
	fn: () => Promise<T>,
	options?: { rethrow?: boolean; onError?: (error: unknown) => void }
): Promise<T | undefined> => {
	if (context.action) {
		trackUserAction(context.action, context.extra)
	}
	try {
		return await fn()
	} catch (error) {
		reportError(error, context)
		options?.onError?.(error)
		if (options?.rethrow) throw error
		return undefined
	}
}

export const installDevErrorLogging = () => {
	if (globalHandlersInstalled) return
	globalHandlersInstalled = true

	const globalObj = globalThis as typeof globalThis & {
		ErrorUtils?: {
			getGlobalHandler?: () =>
				| ((error: unknown, isFatal?: boolean) => void)
				| undefined
			setGlobalHandler?: (
				handler: (error: unknown, isFatal?: boolean) => void
			) => void
		}
		onunhandledrejection?: ((event: unknown) => void) | null
		addEventListener?: (type: string, listener: (event: unknown) => void) => void
		__BOOKNEX_ERRORS__?: {
			list: () => readonly TrackedErrorRecord[]
			latest: () => TrackedErrorRecord | undefined
			clear: () => void
		}
	}

	if (__DEV__) {
		globalObj.__BOOKNEX_ERRORS__ = {
			list: getRecentErrors,
			latest: () => recentErrors[0],
			clear: clearRecentErrors
		}
	}

	const errorUtils = globalObj.ErrorUtils
	if (errorUtils?.setGlobalHandler) {
		const previousHandler = errorUtils.getGlobalHandler?.()
		errorUtils.setGlobalHandler((error: unknown, isFatal?: boolean) => {
			reportError(error, {
				scope: 'global:error-utils',
				level: isFatal ? 'fatal' : 'error',
				action: isFatal ? 'Fatal runtime exception' : 'Uncaught JS exception',
				extra: { isFatal }
			})
			previousHandler?.(error, isFatal)
		})
	}

	const handleRejection = (event: unknown) => {
		const reason =
			isRecord(event) && 'reason' in event ? event.reason : event
		reportError(reason, {
			scope: 'global:unhandled-rejection',
			action: 'Unhandled async operation',
			extra: { eventType: 'unhandledrejection' }
		})
	}

	if (typeof globalObj.addEventListener === 'function') {
		globalObj.addEventListener('unhandledrejection', handleRejection)
	} else {
		const prevRejection = globalObj.onunhandledrejection
		globalObj.onunhandledrejection = (event: unknown) => {
			handleRejection(event)
			prevRejection?.(event)
		}
	}
}

export const createDevQueryCaches = () => ({
	queryCache: new QueryCache({
		onError: (error, query) => {
			reportError(error, {
				scope: 'react-query:query',
				action: 'Fetch query',
				extra: {
					queryKey: query.queryKey,
					queryHash: query.queryHash
				}
			})
		}
	}),
	mutationCache: new MutationCache({
		onError: (error, _variables, _context, mutation) => {
			reportError(error, {
				scope: 'react-query:mutation',
				action: 'Run mutation',
				extra: {
					mutationKey: mutation.options.mutationKey
				}
			})
		}
	})
})
