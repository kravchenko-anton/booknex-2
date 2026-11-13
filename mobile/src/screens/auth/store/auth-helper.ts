import { env } from '@/env-config'
import { errorCatch } from '@/shared/helpers/catch-error'
import axios from 'axios'
import * as SecureStore from 'expo-secure-store'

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

// Use plain axios (not `@/api`) to avoid the require cycle:
// api → interceptors → auth-helper → api
export const getNewTokens = async () => {
	const refreshToken = await getRefreshToken()
	if (!refreshToken) throw new Error('No refresh token')

	try {
		const { data: response } = await axios.post<{
			accessToken: string
			refreshToken: string
		}>(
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
		const message = errorCatch(error)
		if (
			message === 'jwt expired' ||
			message === 'jwt malformed' ||
			message === 'jwt must be provided'
		) {
			await deleteTokensStorage()
		}
		throw error
	}
}
