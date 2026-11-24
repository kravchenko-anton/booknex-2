import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useAuthorize } from '@/screens/auth/useAuthorize'
import { Button, ScrollLayout, Title } from '@/ui'
import { errorToast } from '@/utils/toast'
import { Color } from '@/shared/colors'
import { appName } from '@/shared/utils'
import { Apple, Google } from '@/shared/icons/react-native'
import { Login as LoginIllustration } from '@/shared/illustrations/react-native'
import { env } from '@/env-config'
import { addAnalyticsBreadcrumb, trackEvent } from '@/utils/posthog'
import Constants from 'expo-constants'
import { useEffect, useLayoutEffect, type FC } from 'react'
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

/** Sync gate — avoid async import/`isAvailableAsync` which delays the button (esp. over tunnel). */
const isAppleSignInVisible = () => Platform.OS === 'ios'

const Welcome: FC = () => {
	const { googleLogin, appleLogin } = useAuthStore(
		useShallow(state => ({
			googleLogin: state.googleLogin,
			appleLogin: state.appleLogin
		}))
	)
	const { isLoading: authLoading } = useAuthorize()

	useEffect(() => {
		addAnalyticsBreadcrumb('Viewed Welcome screen', { platform: Platform.OS })
		trackEvent('welcome_screen_viewed', {
			platform: Platform.OS,
			google_available: isGoogleNativeAvailable(),
			apple_visible: isAppleSignInVisible()
		})
	}, [])

	const configureGoogleSignin = async () => {
		const googleModule = await import(
			'@react-native-google-signin/google-signin'
		)
		googleModule.GoogleSignin.configure({
			webClientId: env.GOOGLE_WEB_CLIENT_ID,
			...(env.GOOGLE_IOS_CLIENT_ID
				? { iosClientId: env.GOOGLE_IOS_CLIENT_ID }
				: {}),
			offlineAccess: false
		})
		return googleModule
	}

	useLayoutEffect(() => {
		if (!isGoogleNativeAvailable()) return

		void configureGoogleSignin().catch(async error => {
			const { reportError } = await import('@/utils/error-tracking')
			reportError(error, {
				scope: 'auth:google-configure',
				action: 'Configure Google Sign-In',
				level: 'warning',
				extra: {
					platform: Platform.OS,
					hasWebClientId: Boolean(env.GOOGLE_WEB_CLIENT_ID),
					hasIosClientId: Boolean(env.GOOGLE_IOS_CLIENT_ID)
				}
			})
		})
	}, [])

	const signIn = async () => {
		trackEvent('auth_method_selected', {
			provider: 'google',
			platform: Platform.OS
		})

		if (!isGoogleNativeAvailable()) {
			trackEvent('auth_failed', {
				provider: 'google',
				stage: 'availability_check',
				error_code: 'GOOGLE_NATIVE_UNAVAILABLE'
			})
			return errorToast(
				'Google Sign-In needs the Booknext development build — Expo Go cannot load it',
				{
					scope: 'auth:google-signin',
					action: 'Continue with Google',
					level: 'warning',
					code: 'GOOGLE_NATIVE_UNAVAILABLE'
				}
			)
		}

		let signInCancelledCode: string | undefined
		let inProgressCode: string | undefined
		let playServicesUnavailableCode: string | undefined

		try {
			const { trackUserAction } = await import('@/utils/error-tracking')
			trackUserAction('Continue with Google', {
				platform: Platform.OS
			})

			const {
				GoogleSignin,
				isCancelledResponse,
				isSuccessResponse,
				statusCodes
			} = await configureGoogleSignin()

			signInCancelledCode = statusCodes.SIGN_IN_CANCELLED
			inProgressCode = statusCodes.IN_PROGRESS
			playServicesUnavailableCode = statusCodes.PLAY_SERVICES_NOT_AVAILABLE

			if (Platform.OS === 'android') {
				await GoogleSignin.hasPlayServices({
					showPlayServicesUpdateDialog: true
				})
			}

			const result = await GoogleSignin.signIn()
			if (isCancelledResponse(result)) {
				trackEvent('auth_cancelled', {
					provider: 'google',
					stage: 'native_prompt'
				})
				return
			}

			if (!isSuccessResponse(result)) {
				trackEvent('auth_failed', {
					provider: 'google',
					stage: 'native_sdk',
					error_code: 'GOOGLE_NON_SUCCESS_RESPONSE'
				})
				return errorToast(
					new Error('Google Sign-In did not return a success response'),
					{
						scope: 'auth:google-signin',
						action: 'Continue with Google',
						code: 'GOOGLE_NON_SUCCESS_RESPONSE',
						extra: {
							responseType: (result as { type?: unknown })?.type
						}
					}
				)
			}

			let idToken = result.data.idToken
			if (!idToken) {
				const tokens = await GoogleSignin.getTokens()
				idToken = tokens.idToken
			}

			if (!idToken) {
				trackEvent('auth_failed', {
					provider: 'google',
					stage: 'native_sdk',
					error_code: 'GOOGLE_MISSING_ID_TOKEN'
				})
				return errorToast(
					new Error(
						'Google Sign-In succeeded but no ID token was returned. Check OAuth webClientId configuration.'
					),
					{
						scope: 'auth:google-signin',
						action: 'Continue with Google',
						code: 'GOOGLE_MISSING_ID_TOKEN',
						extra: {
							hasUser: Boolean(result.data.user),
							email: result.data.user?.email,
							scopes: result.data.scopes
						}
					}
				)
			}

			await googleLogin({
				socialId: idToken
			})
		} catch (error) {
			const code =
				typeof error === 'object' && error !== null && 'code' in error
					? String((error as { code?: unknown }).code)
					: undefined

			if (signInCancelledCode && code === signInCancelledCode) {
				trackEvent('auth_cancelled', {
					provider: 'google',
					stage: 'native_prompt'
				})
				return
			}

			trackEvent('auth_failed', {
				provider: 'google',
				stage: 'native_sdk',
				...(code ? { error_code: code } : {})
			})

			if (inProgressCode && code === inProgressCode) {
				return errorToast('Google Sign-In is already in progress', {
					scope: 'auth:google-signin',
					action: 'Continue with Google',
					level: 'warning',
					code
				})
			}

			if (
				playServicesUnavailableCode &&
				code === playServicesUnavailableCode
			) {
				return errorToast(
					'Google Play Services are unavailable or outdated',
					{
						scope: 'auth:google-signin',
						action: 'Continue with Google',
						code
					}
				)
			}

			errorToast(error, {
				scope: 'auth:google-signin',
				action: 'Continue with Google',
				code,
				extra: {
					platform: Platform.OS,
					hasWebClientId: Boolean(env.GOOGLE_WEB_CLIENT_ID),
					hasIosClientId: Boolean(env.GOOGLE_IOS_CLIENT_ID)
				}
			})
		}
	}

	const signInWithApple = async () => {
		trackEvent('auth_method_selected', {
			provider: 'apple',
			platform: Platform.OS
		})

		try {
			const { trackUserAction } = await import('@/utils/error-tracking')
			trackUserAction('Continue with Apple')

			const AppleAuthentication = await import('expo-apple-authentication')
			const credential = await AppleAuthentication.signInAsync({
				requestedScopes: [
					AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
					AppleAuthentication.AppleAuthenticationScope.EMAIL
				]
			})
			if (!credential.identityToken) {
				trackEvent('auth_failed', {
					provider: 'apple',
					stage: 'native_sdk',
					error_code: 'APPLE_MISSING_IDENTITY_TOKEN'
				})
				return errorToast(
					new Error('Apple Sign-In did not return an identity token'),
					{
						scope: 'auth:apple-signin',
						action: 'Continue with Apple',
						code: 'APPLE_MISSING_IDENTITY_TOKEN'
					}
				)
			}
			await appleLogin({
				socialId: credential.identityToken,
				authorizationCode: credential.authorizationCode ?? undefined
			})
		} catch (error) {
			const code =
				error && typeof error === 'object' && 'code' in error
					? String((error as { code?: string }).code)
					: ''
			if (code === 'ERR_REQUEST_CANCELED') {
				trackEvent('auth_cancelled', {
					provider: 'apple',
					stage: 'native_prompt'
				})
				return
			}
			trackEvent('auth_failed', {
				provider: 'apple',
				stage: 'native_sdk',
				...(code ? { error_code: code } : {})
			})
			errorToast(error, {
				scope: 'auth:apple-signin',
				action: 'Continue with Apple',
				code: code || undefined
			})
		}
	}

	const openLegalUrl = (url: string, label: string) => {
		void Linking.openURL(url).catch(error =>
			errorToast(error, {
				scope: 'auth:linking',
				action: `Open ${label}`,
				extra: { url }
			})
		)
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
				{isAppleSignInVisible() ? (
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
				<Title className='mt-2' color={Color.gray} numberOfLines={4}>
					By continuing, you agree to our{' '}
					<Title
						weight='bold'
						onPress={() =>
							openLegalUrl(
								'https://booknext.anton-kravchenko.com/terms-of-service',
								'Terms of Service'
							)
						}>
						Terms of Service
					</Title>{' '}
					and{' '}
					<Title
						weight='bold'
						onPress={() =>
							openLegalUrl(
								'https://booknext.anton-kravchenko.com/privacy-policy',
								'Privacy Policy'
							)
						}>
						Privacy Policy
					</Title>
				</Title>
			</View>
		</ScrollLayout>
	)
}

export default Welcome
