import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useAuthorize } from '@/screens/auth/useAuthorize'
import { Button, ScrollLayout, Title } from '@/ui'
import { errorToast } from '@/utils/toast'
import { Color } from '@/shared/colors'
import { appName } from '@/shared/utils'
import { Apple, Book, Google, Mail } from '@/shared/icons/react-native'
import { Login as LoginIllustration } from '@/shared/illustrations/react-native'
import { env } from '@/env-config'
import Constants from 'expo-constants'
import { useEffect, useLayoutEffect, useState, type FC } from 'react'
import { Linking, NativeModules, Platform, View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'

const isGoogleNativeAvailable = () => {
	// Expo Go never includes this native module.
	if (Constants.appOwnership === 'expo') return false
	try {
		const { TurboModuleRegistry } = require('react-native') as typeof import('react-native')
		// `.get` (not getEnforcing) returns null when the module is missing.
		return (
			!!TurboModuleRegistry.get('RNGoogleSignin') ||
			!!NativeModules.RNGoogleSignin
		)
	} catch {
		return !!NativeModules.RNGoogleSignin
	}
}

const Welcome: FC = () => {
	const { googleLogin, appleLogin } = useAuthStore(
		useShallow(state => ({
			googleLogin: state.googleLogin,
			appleLogin: state.appleLogin
		}))
	)
	const {
		isLoading: authLoading,
		onCreateAccount,
		onContinueWithMail
	} = useAuthorize()
	const [appleAvailable, setAppleAvailable] = useState(false)

	useLayoutEffect(() => {
		if (!isGoogleNativeAvailable()) return

		void import('@react-native-google-signin/google-signin').then(
			({ GoogleSignin }) => {
				GoogleSignin.configure({
					webClientId: env.GOOGLE_WEB_CLIENT_ID,
					...(env.GOOGLE_IOS_CLIENT_ID
						? { iosClientId: env.GOOGLE_IOS_CLIENT_ID }
						: {}),
					offlineAccess: false
				})
			}
		)
	}, [])

	useEffect(() => {
		if (Platform.OS !== 'ios') return
		void import('expo-apple-authentication').then(AppleAuthentication => {
			void AppleAuthentication.isAvailableAsync().then(setAppleAvailable)
		})
	}, [])

	const signIn = async () => {
		if (!isGoogleNativeAvailable()) {
			return errorToast(
				'Google Sign-In needs the Booknex development build — Expo Go cannot load it'
			)
		}

		try {
			const { GoogleSignin, isSuccessResponse } = await import(
				'@react-native-google-signin/google-signin'
			)

			if (Platform.OS === 'android') {
				await GoogleSignin.hasPlayServices({
					showPlayServicesUpdateDialog: true
				})
			}

			const result = await GoogleSignin.signIn()
			if (!isSuccessResponse(result) || !result.data.idToken) {
				return errorToast('Something went wrong')
			}

			googleLogin({
				socialId: result.data.idToken
			})
		} catch {
			errorToast('Something went wrong')
		}
	}

	const signInWithApple = async () => {
		try {
			const AppleAuthentication = await import('expo-apple-authentication')
			const credential = await AppleAuthentication.signInAsync({
				requestedScopes: [
					AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
					AppleAuthentication.AppleAuthenticationScope.EMAIL
				]
			})
			if (!credential.identityToken) {
				return errorToast('Something went wrong')
			}
			appleLogin({
				socialId: credential.identityToken
			})
		} catch (error) {
			const code =
				error && typeof error === 'object' && 'code' in error
					? String((error as { code?: string }).code)
					: ''
			if (code === 'ERR_REQUEST_CANCELED') return
			errorToast('Something went wrong')
		}
	}

	return (
		<ScrollLayout padBottomMenu={false}>
			<View className='mb-4 mt-[20%] w-full items-center'>
				<LoginIllustration width={200} height={200} />
			</View>
			<View className='mx-4'>
				<Title
					center
					numberOfLines={2}
					size='xxl'
					color={Color.white}
					weight='medium'
					className='mb-6'>
					Welcome to
					<Title
						numberOfLines={2}
						size='xxl'
						color={Color.primary}
						weight='bold'>
						{` ${appName}`}
					</Title>
					,{'\n'}the best place to read books
				</Title>
				<Button
					size='md'
					isLoading={authLoading === 'google'}
					className='mb-3 py-2'
					icon={Google}
					variant='muted'
					onPress={signIn}>
					Continue with Google
				</Button>
				{appleAvailable ? (
					<Button
						size='md'
						isLoading={authLoading === 'apple'}
						className='mb-3 py-2'
						icon={Apple}
						variant='muted'
						onPress={signInWithApple}>
						Continue with Apple
					</Button>
				) : null}
				<Button
					size='md'
					variant='muted'
					isLoading={authLoading === 'mail-login'}
					className='mb-2 py-2'
					icon={Mail}
					onPress={onContinueWithMail}>
					Continue with Email
				</Button>
				<View className='border-bordered flex-row items-center justify-center border-b-2 border-b-2'>
					<Title
						center
						weight='bold'
						size='md'
						className='bg-background overflow-50 -mb-[11px] mt-2 w-[50px]'>
						Or
					</Title>
				</View>
				<View className='mt-4'>
					<Button
						size='md'
						className='mb-2 py-2'
						variant='foreground'
						icon={Book}
						onPress={() => onCreateAccount()}>
						Create account
					</Button>
				</View>
				<Title className='mt-2' color={Color.gray} numberOfLines={4}>
					By continuing, you agree to our{' '}
					<Title
						weight='bold'
						onPress={() =>
							Linking.openURL('https://booknex.up.railway.app/terms-of-service')
						}>
						Terms of Service
					</Title>{' '}
					and{' '}
					<Title
						weight='bold'
						onPress={() =>
							Linking.openURL('https://booknex.up.railway.app/privacy-policy')
						}>
						Privacy Policy
					</Title>
				</Title>
			</View>
		</ScrollLayout>
	)
}

export default Welcome
