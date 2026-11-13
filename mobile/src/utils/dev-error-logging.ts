import { MutationCache, QueryCache } from '@tanstack/react-query'
import { LogBox } from 'react-native'

const logDevError = (scope: string, error: unknown) => {
	if (!__DEV__) return
	const stack = error instanceof Error ? error.stack : undefined
	console.error(`[Booknex:${scope}]`, error, stack ?? '')
}

export const installDevErrorLogging = () => {
	if (!__DEV__) return

	const ErrorUtils = (
		globalThis as typeof globalThis & {
			ErrorUtils?: {
				getGlobalHandler?: () => ((error: Error, isFatal?: boolean) => void) | undefined
				setGlobalHandler: (
					handler: (error: Error, isFatal?: boolean) => void
				) => void
			}
		}
	).ErrorUtils

	if (ErrorUtils?.setGlobalHandler) {
		const previous = ErrorUtils.getGlobalHandler?.()
		ErrorUtils.setGlobalHandler((error, isFatal) => {
			logDevError(isFatal ? 'fatal' : 'js', error)
			previous?.(error, isFatal)
		})
	}

	const rejectionHandler = (event: { reason?: unknown } | unknown) => {
		const reason =
			event && typeof event === 'object' && 'reason' in event
				? (event as { reason?: unknown }).reason
				: event
		logDevError('unhandledRejection', reason)
	}

	const target = globalThis as typeof globalThis & {
		addEventListener?: (type: string, listener: (event: unknown) => void) => void
		onunhandledrejection?: ((event: unknown) => void) | null
	}

	if (typeof target.addEventListener === 'function') {
		target.addEventListener('unhandledrejection', rejectionHandler)
	} else {
		target.onunhandledrejection = rejectionHandler
	}

	LogBox.ignoreLogs([])
}

export const createDevQueryCaches = () => {
	if (!__DEV__) {
		return {
			queryCache: new QueryCache(),
			mutationCache: new MutationCache()
		}
	}

	return {
		queryCache: new QueryCache({
			onError: error => logDevError('react-query:query', error)
		}),
		mutationCache: new MutationCache({
			onError: error => logDevError('react-query:mutation', error)
		})
	}
}
