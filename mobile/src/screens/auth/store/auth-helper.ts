import { env } from '@/env-config'
import { errorCatch } from '@/shared/helpers/catch-error'
import axios, { isAxiosError } from 'axios'
import * as SecureStore from 'expo-secure-store'

export class MissingRefreshTokenError extends Error {
	constructor(message = 'No refresh token') {
		super(message)
		this.name = 'MissingRefreshTokenError'
	}
}

export const isSessionInvalidError = (error: unknown): boolean => {
	if (
		error instanceof MissingRefreshTokenError ||
		(typeof error === 'object' &&
			error !== null &&
			'name' in error &&
			error.name === 'MissingRefreshTokenError')
	) {
		return true
	}

	if (isAxiosError(error)) {
		const status = error.response?.status
		if (status === 400 || status === 401) {
			return true
		}
	}

	const message = errorCatch(error)
	return (
		message === 'No refresh token' ||
		message === 'jwt expired' ||
		message === 'jwt malformed' ||
		message === 'jwt must be provided'
	)
}

export const getAccessToken = async () => {
	const accessToken = await SecureStore.getItemAsync('accessToken')
	return accessToken || null
}

export const getRefreshToken = async () => {
	const refreshToken = await SecureStore.getItemAsync('refreshToken')
	return refreshToken || null
}

export const saveTokensStorage = async (data: {
	accessToken: string
	refreshToken: string
}) => {
	await SecureStore.setItemAsync('accessToken', data.accessToken)
	await SecureStore.setItemAsync('refreshToken', data.refreshToken)
}

export const deleteTokensStorage = async () => {
	await SecureStore.deleteItemAsync('accessToken')
	await SecureStore.deleteItemAsync('refreshToken')
}

interface RefreshTokensResponse {
	accessToken: string
	refreshToken: string
}

let inFlightRefresh: Promise<RefreshTokensResponse> | null = null

// Use plain axios (not `@/api`) to avoid the require cycle:
// api → interceptors → auth-helper → api
export const getNewTokens = async () => {
	if (inFlightRefresh) return inFlightRefresh

	inFlightRefresh = (async () => {
		const refreshToken = await getRefreshToken()
		if (!refreshToken) throw new MissingRefreshTokenError()

		try {
			const { data: response } = await axios.post<RefreshTokensResponse>(
				`${env.SERVER_URL}/auth/refresh`,
				{ refreshToken },
				{ headers: { 'Content-Type': 'application/json' } }
			)

			if (!response?.accessToken) throw new Error('No access token')

			await saveTokensStorage({
				accessToken: response.accessToken,
				refreshToken: response.refreshToken
			})

			return response
		} catch (error) {
			if (isSessionInvalidError(error)) {
				await deleteTokensStorage()
			}
			throw error
		}
	})()

	try {
		return await inFlightRefresh
	} finally {
		inFlightRefresh = null
	}
}
