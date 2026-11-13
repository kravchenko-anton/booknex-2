import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useAuthorize } from '@/screens/auth/useAuthorize'
import { Button, ScrollLayout, Title } from '@/ui'
import { errorToast } from '@/utils/toast'
import { Color } from '@/shared/colors'
import { appName } from '@/shared/utils'
import { Book, Google, Mail } from '@/shared/icons/react-native'
import { Login as LoginIllustration } from '@/shared/illustrations/react-native'
import { env } from '@/env-config'
import Constants from 'expo-constants'
import { useLayoutEffect, type FC } from 'react'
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
	const { googleLogin } = useAuthStore(
		useShallow(state => ({
			googleLogin: state.googleLogin
		}))
	)
	const {
		isLoading: authLoading,
		onCreateAccount,
		onContinueWithMail
	} = useAuthorize()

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
		} catch (error) {
			console.error(error)
			errorToast('Something went wrong')
		}
	}

	return (
		<ScrollLayout>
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
