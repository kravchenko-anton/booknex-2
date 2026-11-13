import { AsyncLocalStorage } from 'node:async_hooks'

/** Per-request privacy state shared by analytics & error-tracking sinks. */
export interface TrackingContextState {
	suppressed: boolean
}

const storage = new AsyncLocalStorage<TrackingContextState>()

type HeaderValue = string | string[] | undefined
type HeaderBag = Record<string, HeaderValue>

const firstHeader = (value: HeaderValue) =>
	(Array.isArray(value) ? value[0] : value)?.trim().toLowerCase()

/**
 * Returns true when the client signals an analytics opt-out via
 * `X-Tracking-Enabled: false|0`, `DNT: 1` (Do Not Track) or `Sec-GPC: 1`
 * (Global Privacy Control).
 */
export const hasOptOutHeaders = (headers: HeaderBag | undefined): boolean => {
	if (!headers) return false
	const tracking = firstHeader(headers['x-tracking-enabled'])
	if (tracking === 'false' || tracking === '0') return true
	if (firstHeader(headers['dnt']) === '1') return true
	return firstHeader(headers['sec-gpc']) === '1'
}

interface TrackableRequest {
	headers?: HeaderBag
	user?: { trackingEnabled?: boolean | null } | null
}

/** True when the request's user disabled tracking or sent opt-out headers. */
export const isRequestTrackingSuppressed = (
	request: TrackableRequest | undefined
): boolean =>
	request?.user?.trackingEnabled === false || hasOptOutHeaders(request?.headers)

/** Runs `callback` inside a mutable tracking context. */
export const runWithTrackingContext = <T>(
	suppressed: boolean,
	callback: () => T
): T => storage.run({ suppressed }, callback)

/** Marks the current async context as opted out (e.g. after auth resolves the user). */
export const suppressTrackingInContext = () => {
	const state = storage.getStore()
	if (state) state.suppressed = true
}

/** True when the current async context must not emit analytics or error events. */
export const isTrackingSuppressed = (): boolean =>
	storage.getStore()?.suppressed === true
