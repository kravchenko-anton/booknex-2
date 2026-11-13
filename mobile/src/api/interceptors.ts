import {
	deleteTokensStorage,
	getAccessToken,
	getNewTokens
} from '@/screens/auth/store/auth-helper'
import { errorToast } from '@/utils/toast'
import axios, { type InternalAxiosRequestConfig } from 'axios'
import { errorCatch } from '@/shared/helpers/catch-error'

export const instance = axios.create({
	headers: {
		'Content-Type': 'application/json'
	}
})

export const axiosRequestInstance = async (
	config: InternalAxiosRequestConfig<any>
) => {
	const accessToken = await getAccessToken()
	if (config.headers && accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`
	}
	return config
}

export const axiosResponseInstance = async (error: any) => {
	const originalRequest = error.config
	if (!error.response) {
		errorToast(error)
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
		errorToast(error)
		return Promise.reject(error)
	}

	originalRequest._isRetry = true
	try {
		await getNewTokens()
		const accessToken = await getAccessToken()
		return await axios.request({
			...originalRequest,
			headers: {
				...originalRequest.headers,
				Authorization: accessToken ? `Bearer ${accessToken}` : undefined
			}
		})
	} catch (refreshError) {
		await deleteTokensStorage()
		errorToast(refreshError)
		return Promise.reject(refreshError)
	}
}

instance.interceptors.request.use(axiosRequestInstance)
instance.interceptors.response.use(response => response, axiosResponseInstance)
