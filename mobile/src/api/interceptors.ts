import {
	deleteTokensStorage,
	getAccessToken,
	getNewTokens
} from '@/screens/auth/store/auth-helper'
import { errorCatch } from '@/shared/helpers/catch-error'
import {
	enrichHttpError,
	markErrorHandled,
	scheduleFallbackErrorReport
} from '@/utils/error-tracking'
import {
	create,
	isCancel,
	type InternalAxiosRequestConfig
} from 'axios'
import { getPostHogTracingHeaders } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'

interface TimedRequestConfig<D = unknown> extends InternalAxiosRequestConfig<D> {
	_startedAt?: number
	_isRetry?: boolean
}

export const instance = create({
	headers: {
		'Content-Type': 'application/json'
	}
})

export const markRequestStart = <D = unknown>(
	config: TimedRequestConfig<D>
) => {
	config._startedAt = Date.now()
	if (config.headers) {
		const tracingHeaders = getPostHogTracingHeaders()
		for (const [key, value] of Object.entries(tracingHeaders)) {
			config.headers.set?.(key, value)
			if (!config.headers.set) {
				;(config.headers as Record<string, string>)[key] = value
			}
		}
	}
	return config
}

export const enrichAxiosError = (error: any) => {
	const config = error?.config as TimedRequestConfig | undefined
	const method = config?.method?.toUpperCase()
	const url = config?.url
	const durationMs =
		typeof config?._startedAt === 'number'
			? Date.now() - config._startedAt
			: undefined

	enrichHttpError(error, {
		method,
		url,
		baseURL: config?.baseURL,
		status: error?.response?.status,
		statusText: error?.response?.statusText,
		durationMs,
		code: error?.code,
		responseData: error?.response?.data
	})

	const endpoint = [method, url].filter(Boolean).join(' ')
	return {
		endpoint: endpoint || 'HTTP request'
	}
}

export const axiosRequestInstance = async (
	config: TimedRequestConfig<any>
) => {
	markRequestStart(config)
	const accessToken = await getAccessToken()
	if (config.headers && accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`
	}
	return config
}

export const axiosResponseInstance = async (error: any) => {
	if (isCancel(error)) {
		markErrorHandled(error)
		return Promise.reject(error)
	}

	const { endpoint } = enrichAxiosError(error)
	const originalRequest = error.config
	if (!error.response) {
		scheduleFallbackErrorReport(
			error,
			{
				scope: 'api:network',
				action: endpoint
			},
			err =>
				errorToast(err, {
					scope: 'api:network',
					action: endpoint
				})
		)
		return Promise.reject(error)
	}

	const message = errorCatch(error)
	const shouldRefresh =
		(error.response.status === 401 ||
			message === 'jwt expired' ||
			message === 'jwt malformed' ||
			message === 'jwt must be provided') &&
		originalRequest &&
		!originalRequest._isRetry

	if (!shouldRefresh) {
		scheduleFallbackErrorReport(
			error,
			{
				scope: 'api:http',
				action: endpoint
			},
			err =>
				errorToast(err, {
					scope: 'api:http',
					action: endpoint
				})
		)
		return Promise.reject(error)
	}

	originalRequest._isRetry = true
	try {
		await getNewTokens()
		const accessToken = await getAccessToken()
		return await instance.request({
			...originalRequest,
			headers: {
				...originalRequest.headers,
				Authorization: accessToken ? `Bearer ${accessToken}` : undefined
			}
		})
	} catch (refreshError) {
		enrichAxiosError(refreshError)
		await deleteTokensStorage()
		errorToast(refreshError, {
			scope: 'api:token-refresh',
			action: 'Refresh session token'
		})
		return Promise.reject(refreshError)
	}
}

instance.interceptors.request.use(axiosRequestInstance)
instance.interceptors.response.use(response => response, axiosResponseInstance)
