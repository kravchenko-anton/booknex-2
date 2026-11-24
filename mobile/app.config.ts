import type { ExpoConfig } from 'expo/config'

const googleWebClientId =
	process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ??
	process.env.GOOGLE_WEB_CLIENT_ID
const googleIosClientId =
	process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ??
	process.env.GOOGLE_IOS_CLIENT_ID
const googleIosUrlScheme =
	process.env.EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME ??
	process.env.GOOGLE_IOS_URL_SCHEME ??
	'com.googleusercontent.apps.316908522618-2fkhaufdp5a3igkckpv9nfmd106iplis'

const googleSignInPlugin: ExpoConfig['plugins'] = googleIosUrlScheme
	? [
			[
				'@react-native-google-signin/google-signin',
				{ iosUrlScheme: googleIosUrlScheme }
			]
		]
	: ['@react-native-google-signin/google-signin']

const config: ExpoConfig = {
	name: 'Booknext',
	slug: 'booknex',
	scheme: 'booknex',
	version: '1.0.0',
	orientation: 'portrait',
	icon: './assets/icon-dark.png',
	userInterfaceStyle: 'dark',
	runtimeVersion: {
		policy: 'appVersion'
	},
	updates: {
		url: 'https://u.expo.dev/aa363a49-823b-4b2e-828f-8204d270294c'
	},
	ios: {
		icon: {
			light: './assets/icon-dark.png',
			dark: './assets/icon-dark.png',
			tinted: './assets/icon-tinted.png'
		},
		supportsTablet: false,
		bundleIdentifier: 'com.booknex.app',
		usesAppleSignIn: true,
		infoPlist: {
			ITSAppUsesNonExemptEncryption: false
		}
	},
	android: {
		package: 'com.booknex.app',
		adaptiveIcon: {
			backgroundColor: '#111113',
			foregroundImage: './assets/android-icon-foreground.png',
			backgroundImage: './assets/android-icon-background.png',
			monochromeImage: './assets/android-icon-monochrome.png'
		}
	},
	web: {
		favicon: './assets/favicon.png'
	},
	plugins: [
		'expo-font',
		'expo-asset',
		'react-native-bottom-tabs',
		'expo-secure-store',
		'expo-localization',
		'expo-apple-authentication',
		[
			'expo-splash-screen',
			{
				backgroundColor: '#111113',
				image: './assets/splash-icon.png',
				imageWidth: 200
			}
		],
		...(googleSignInPlugin ?? []),
		'expo-dev-client'
	],
	extra: {
		eas: {
			projectId: 'aa363a49-823b-4b2e-828f-8204d270294c'
		},
		sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DNC ?? process.env.SENTRY_DNC,
		serverUrl: process.env.EXPO_PUBLIC_SERVER_URL ?? process.env.SERVER_URL,
		storageUrl:
			process.env.EXPO_PUBLIC_STORAGE_URL ?? process.env.STORAGE_URL,
		googleWebClientId,
		googleIosClientId,
		posthogApiKey:
			process.env.EXPO_PUBLIC_POSTHOG_API_KEY ?? process.env.POSTHOG_API_KEY,
		posthogHost:
			process.env.EXPO_PUBLIC_POSTHOG_HOST ??
			process.env.POSTHOG_HOST ??
			'https://us.i.posthog.com'
	}
}

export default config
