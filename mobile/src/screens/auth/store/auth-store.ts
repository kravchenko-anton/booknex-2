import { trackMetric } from '@/utils/metrics'
import { identifyUser, resetAnalytics } from '@/utils/posthog'
import api from '@/api'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import { errorToast } from '@/utils/toast'
import type { AuthOutput } from '@/shared/api-client'
import { globalErrors } from '@/shared/errors'
import type { AuthDtoType } from '@/shared/validation/auth/auth.schema'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { saveTokensStorage } from './auth-helper'

export interface AuthStoreStateType {
	isLoading: 'google' | 'apple' | 'mail-register' | 'mail-login' | false
	authType: 'register' | 'login' | null
	user: AuthOutput['user'] | null
}
export interface AuthStoreActionsType {
	mailLogin: (payload: AuthDtoType) => void
	mailRegister: (payload: AuthDtoType) => void
	googleLogin: (payload: { socialId: string }) => void
	appleLogin: (payload: { socialId: string }) => void
	logout: () => void
}

export const initialState: AuthStoreStateType = {
	isLoading: false,
	authType: null,
	user: null
}

const applyAuthSuccess = (
	set: (partial: Partial<AuthStoreStateType>) => void,
	loginResponse: AuthOutput,
	metric: string,
	authTypeOverride?: 'register' | 'login'
) => {
	set({
		isLoading: false,
		user: loginResponse.user,
		authType:
			authTypeOverride ??
			(loginResponse.type as 'register' | 'login' | undefined) ??
			'login'
	})
	identifyUser(loginResponse.user)
	trackMetric(metric)
}

export const useAuthStore = create<AuthStoreStateType & AuthStoreActionsType>()(
	persist(
		set => ({
			...initialState,
			mailLogin: async ({ email, password }) => {
				set({
					isLoading: 'mail-login'
				})
				try {
					const { data: loginResponse } = await api.auth.mailLogin({
						email,
						password
					})
					if (!loginResponse.accessToken || !loginResponse.refreshToken)
						throw new Error(globalErrors.somethingWrong)
					await saveTokensStorage({
						accessToken: loginResponse.accessToken,
						refreshToken: loginResponse.refreshToken
					})
					applyAuthSuccess(set, loginResponse, 'mail-login', 'login')
				} catch {
					errorToast(globalErrors.somethingWrong)
					set({
						isLoading: false,
						user: null,
						authType: null
					})
				}
			},
			mailRegister: async ({ email, password }) => {
				set({
					isLoading: 'mail-register'
				})
				try {
					const { data: registerResponse } = await api.auth.mailRegister({
						email,
						password
					})
					if (!registerResponse.accessToken || !registerResponse.refreshToken)
						throw new Error(globalErrors.somethingWrong)
					await saveTokensStorage({
						accessToken: registerResponse.accessToken,
						refreshToken: registerResponse.refreshToken
					})
					applyAuthSuccess(set, registerResponse, 'mail-register', 'register')
				} catch {
					errorToast(globalErrors.somethingWrong)
					set({
						isLoading: false,
						user: null,
						authType: null
					})
				}
			},
			googleLogin: async socialId => {
				set({
					isLoading: 'google'
				})
				try {
					const { data: loginResponse } = await api.auth.googleSign(socialId)
					if (!loginResponse.accessToken || !loginResponse.refreshToken)
						throw new Error(globalErrors.somethingWrong)
					await saveTokensStorage({
						accessToken: loginResponse.accessToken,
						refreshToken: loginResponse.refreshToken
					})
					applyAuthSuccess(set, loginResponse, 'google-login')
				} catch {
					errorToast(globalErrors.somethingWrong)
					set({
						isLoading: false,
						user: null,
						authType: null
					})
				}
			},
			appleLogin: async socialId => {
				set({
					isLoading: 'apple'
				})
				try {
					const { data: loginResponse } = await api.auth.appleSign(socialId)
					if (!loginResponse.accessToken || !loginResponse.refreshToken)
						throw new Error(globalErrors.somethingWrong)
					await saveTokensStorage({
						accessToken: loginResponse.accessToken,
						refreshToken: loginResponse.refreshToken
					})
					applyAuthSuccess(set, loginResponse, 'apple-login')
				} catch {
					errorToast(globalErrors.somethingWrong)
					set({
						isLoading: false,
						user: null,
						authType: null
					})
				}
			},
			logout: () => {
				set({
					isLoading: false,
					user: null,
					authType: null
				})
				resetAnalytics()
				trackMetric('logout')
			}
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
