import type { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
	name: 'Booknex',
	slug: 'booknex',
	scheme: 'booknex',
	version: '1.0.0',
	orientation: 'portrait',
	icon: './assets/icon.png',
	userInterfaceStyle: 'dark',
	ios: {
		supportsTablet: true,
		bundleIdentifier: 'com.booknex.app'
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
		'expo-secure-store',
		[
			'expo-splash-screen',
			{
				backgroundColor: '#111113',
				image: './assets/icon.png'
			}
		],
		'@react-native-google-signin/google-signin',
		'expo-dev-client'
	],
	extra: {
		eas: {
			projectId: 'aa363a49-823b-4b2e-828f-8204d270294c'
		},
		sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DNC ?? process.env.SENTRY_DNC,
		serverUrl: process.env.EXPO_PUBLIC_SERVER_URL ?? process.env.SERVER_URL,
		storageUrl:
			process.env.EXPO_PUBLIC_STORAGE_URL ?? process.env.STORAGE_URL
	}
}

export default config
