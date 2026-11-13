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
		if (user && authType === 'login')
			//  Matter to prevent error with nested navigation
			navigate('Featured')
		if (user && authType === 'register') navigate('UpdateRecommendation')
	}, [user, authType])

	return {
		isLoading,
		onContinueWithMail: () => navigate('Login'),
		onCreateAccount: () => navigate('Register')
	}
}
