import api from '@/api'
import type { AuthOutput } from '@/shared/api-client'
import { reportError } from '@/utils/error-tracking'
import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import { identifyUser, resetAnalytics } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { deleteTokensStorage, saveTokensStorage } from './auth-helper'

export interface AuthStoreStateType {
	isLoading: 'google' | 'apple' | false
	authType: 'register' | 'login' | null
	user: AuthOutput['user'] | null
}
export interface AuthStoreActionsType {
	googleLogin: (payload: { socialId: string }) => Promise<boolean>
	appleLogin: (payload: { socialId: string }) => Promise<boolean>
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
	haptics.success()
}

type SocialProvider = 'google' | 'apple'

const performSocialLogin = async (
	set: (partial: Partial<AuthStoreStateType>) => void,
	provider: SocialProvider,
	socialId: { socialId: string }
): Promise<boolean> => {
	const isGoogle = provider === 'google'
	set({ isLoading: provider })
	try {
		const { data: loginResponse } = isGoogle
			? await api.auth.googleSign(socialId)
			: await api.auth.appleSign(socialId)

		if (
			!loginResponse?.accessToken ||
			!loginResponse?.refreshToken ||
			!loginResponse?.user
		) {
			throw new Error(
				`${isGoogle ? 'Google' : 'Apple'} auth response is missing tokens or user profile`
			)
		}

		await saveTokensStorage({
			accessToken: loginResponse.accessToken,
			refreshToken: loginResponse.refreshToken
		})
		applyAuthSuccess(
			set,
			loginResponse,
			isGoogle ? 'google-login' : 'apple-login'
		)
		return true
	} catch (error) {
		errorToast(error, {
			scope: isGoogle ? 'auth:google-login' : 'auth:apple-login',
			action: isGoogle ? 'Continue with Google' : 'Continue with Apple'
		})
		set({
			isLoading: false,
			user: null,
			authType: null
		})
		return false
	}
}

export const useAuthStore = create<AuthStoreStateType & AuthStoreActionsType>()(
	persist(
		set => ({
			...initialState,
			googleLogin: socialId => performSocialLogin(set, 'google', socialId),
			appleLogin: socialId => performSocialLogin(set, 'apple', socialId),
			logout: () => {
				set({
					isLoading: false,
					user: null,
					authType: null
				})
				void deleteTokensStorage().catch(error => {
					reportError(error, {
						scope: 'auth:logout',
						action: 'Clear stored auth tokens',
						level: 'warning'
					})
				})
				resetAnalytics()
				trackMetric('logout')
				haptics.medium()
			}
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
