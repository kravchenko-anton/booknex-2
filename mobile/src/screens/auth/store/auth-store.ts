import { trackMetric } from '@/utils/metrics'
import api from '@/api'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import { errorToast } from '@/utils/toast'
import * as Sentry from '@sentry/react-native'
import type { AuthOutput } from '@/shared/api-client'
import { globalErrors } from '@/shared/errors'
import type { AuthDtoType } from '@/shared/validation/auth/auth.schema'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { saveTokensStorage } from './auth-helper'

export interface AuthStoreStateType {
	isLoading: 'google' | 'mail-register' | 'mail-login' | false
	authType: 'register' | 'login' | null
	user: AuthOutput['user'] | null
}
export interface AuthStoreActionsType {
	mailLogin: (payload: AuthDtoType) => void
	mailRegister: (payload: AuthDtoType) => void
	googleLogin: (payload: { socialId: string }) => void
	logout: () => void
}

export const initialState: AuthStoreStateType = {
	isLoading: false,
	authType: null,
	user: null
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
					set({
						isLoading: false,
						user: loginResponse.user,
						authType: 'login'
					})
					trackMetric('mail-login')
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
					set({
						isLoading: false,
						user: registerResponse.user,
						authType: 'register'
					})
					trackMetric('mail-register')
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
					set({
						isLoading: false,
						user: loginResponse.user,
						authType: loginResponse.type as 'register' | 'login'
					})
					trackMetric('google-login')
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
				trackMetric('logout')
			}
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
