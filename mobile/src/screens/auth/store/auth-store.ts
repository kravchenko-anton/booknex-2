import api from '@/api'
import { registerSessionExpiredHandler } from '@/api/interceptors'
import type { AuthOutput } from '@/shared/api-client'
import { reportError } from '@/utils/error-tracking'
import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import {
	type AuthFlowType,
	type AuthProvider,
	applyTrackingPreference,
	flushAnalytics,
	identifyUser,
	resetAnalytics,
	trackEvent
} from '@/utils/posthog'
import { clearAllCachedEbooks } from '@/screens/reader/functions/load-ebook'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { errorToast, infoToast, successToast } from '@/utils/toast'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { deleteTokensStorage, saveTokensStorage } from './auth-helper'

export interface AuthStoreStateType {
	isLoading: 'google' | 'apple' | false
	authType: AuthFlowType | null
	lastAuthProvider: AuthProvider | null
	user: (AuthOutput['user'] & { id?: string | null }) | null
}
export interface AuthStoreActionsType {
	googleLogin: (payload: { socialId: string }) => Promise<boolean>
	appleLogin: (payload: {
		socialId: string
		authorizationCode?: string
	}) => Promise<boolean>
	logout: () => void
	deleteAccount: (authorizationCode?: string) => Promise<boolean>
	expireSession: (reason?: string) => void
}

export const initialState: AuthStoreStateType = {
	isLoading: false,
	authType: null,
	lastAuthProvider: null,
	user: null
}

const applyAuthSuccess = (
	set: (partial: Partial<AuthStoreStateType>) => void,
	loginResponse: AuthOutput,
	metric: string,
	provider: AuthProvider,
	authTypeOverride?: AuthFlowType
) => {
	const resolvedAuthType: AuthFlowType =
		authTypeOverride ??
		(loginResponse.type as AuthFlowType | undefined) ??
		'login'
	const userWithId = loginResponse.user as AuthOutput['user'] & {
		id?: string | null
	}
	if (typeof userWithId.trackingEnabled === 'boolean') {
		applyTrackingPreference(userWithId.trackingEnabled)
	}
	set({
		isLoading: false,
		user: userWithId,
		authType: resolvedAuthType,
		lastAuthProvider: provider
	})
	identifyUser(userWithId, {
		authProvider: provider,
		authType: resolvedAuthType
	})
	trackEvent('user_signed_in', {
		provider,
		auth_type: resolvedAuthType,
		is_new_user: resolvedAuthType === 'register',
		email: userWithId.email ?? undefined
	})
	trackMetric(
		metric,
		1,
		{ provider, auth_type: resolvedAuthType },
		{ skipPostHog: true }
	)
	haptics.success()
}

type SocialProvider = AuthProvider

const performSocialLogin = async (
	set: (partial: Partial<AuthStoreStateType>) => void,
	provider: SocialProvider,
	socialId: { socialId: string; authorizationCode?: string }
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
			isGoogle ? 'google-login' : 'apple-login',
			provider
		)
		return true
	} catch (error) {
		trackEvent('auth_failed', {
			provider,
			stage: 'backend_auth',
			error_message:
				error instanceof Error ? error.message : String(error ?? 'Auth failed')
		})
		errorToast(error, {
			scope: isGoogle ? 'auth:google-login' : 'auth:apple-login',
			action: isGoogle ? 'Continue with Google' : 'Continue with Apple'
		})
		set({
			isLoading: false,
			user: null,
			authType: null,
			lastAuthProvider: null
		})
		return false
	}
}

const clearAuthSession = (
	set: (partial: Partial<AuthStoreStateType>) => void,
	scope: 'auth:logout' | 'auth:session-expired',
	action: string
) => {
	set({
		isLoading: false,
		user: null,
		authType: null,
		lastAuthProvider: null
	})
	void deleteTokensStorage().catch(error => {
		reportError(error, {
			scope,
			action,
			level: 'warning'
		})
	})
	void flushAnalytics().finally(() => {
		resetAnalytics()
	})
}

export const useAuthStore = create<AuthStoreStateType & AuthStoreActionsType>()(
	persist(
		(set, get) => ({
			...initialState,
			googleLogin: socialId => performSocialLogin(set, 'google', socialId),
			appleLogin: socialId => performSocialLogin(set, 'apple', socialId),
			logout: () => {
				const { user, lastAuthProvider } = get()
				trackEvent('user_logged_out', {
					...(user?.email ? { email: user.email } : {}),
					...(lastAuthProvider ? { provider: lastAuthProvider } : {})
				})
				trackMetric('logout', 1, undefined, { skipPostHog: true })
				clearAuthSession(set, 'auth:logout', 'Clear stored auth tokens')
				haptics.medium()
			},
			deleteAccount: async (authorizationCode?: string) => {
				try {
					await api.user.deleteAccount(
						authorizationCode ? { authorizationCode } : {}
					)
					useReadingProgressStore.getState().clearHistory()
					void clearAllCachedEbooks()
					clearAuthSession(set, 'auth:logout', 'Delete account cleanup')
					haptics.success()
					successToast('Your account and data have been permanently deleted.')
					return true
				} catch (error) {
					errorToast(error, {
						scope: 'auth:delete-account',
						action: 'Delete account'
					})
					return false
				}
			},
			expireSession: (reason = 'session_expired') => {
				const { user, lastAuthProvider } = get()
				if (!user) return
				trackEvent('auth_session_expired', {
					reason,
					...(lastAuthProvider ? { provider: lastAuthProvider } : {})
				})
				clearAuthSession(
					set,
					'auth:session-expired',
					'Clear expired auth tokens'
				)
			}
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)

registerSessionExpiredHandler(reason => {
	const hadUser = Boolean(useAuthStore.getState().user)
	useAuthStore.getState().expireSession(reason)
	if (hadUser) {
		infoToast('Session expired. Please sign in again.')
	}
})
