import { useTypedNavigation } from '@/hooks'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'

export const useAuthorize = () => {
	const { navigate } = useTypedNavigation()
	const { user, isLoading, authType } = useAuthStore(
		useShallow(state => ({
			user: state.user,
			authType: state.authType,
			isLoading: state.isLoading
		}))
	)
	useEffect(() => {
		if (!user || authType !== 'register') return
		try {
			navigate('UpdateRecommendation')
		} catch (error) {
			void import('@/utils/error-tracking').then(({ reportError }) =>
				reportError(error, {
					scope: 'auth:navigation',
					action: 'Navigate to recommendation setup',
					level: 'warning'
				})
			)
		}
	}, [user, authType])

	return {
		isLoading
	}
}
