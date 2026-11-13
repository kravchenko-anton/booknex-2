import Navigation from '@/navigation/navigation'
import { AppErrorBoundary } from '@/ui/error-boundary'
import Toast from '@/ui/toast'
import { warmReaderFonts } from '@/screens/reader/injections/font-injection'
import { QueryKeys } from '@/shared/utils/query-keys'
import {
	createDevQueryCaches,
	installDevErrorLogging,
	reportError
} from '@/utils/error-tracking'
import { clientStorage } from '@/utils/mmkv-wrapper'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useCustomizationStore } from '@/screens/reader/components/reader-customization/customization-store'
import { useFocusStore } from '@/screens/reader/functions/focus-store'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import {
	applyTrackingPreference,
	flushAnalytics,
	identifyUser,
	posthog,
	registerSuperProperties,
	syncPersonProperties,
	trackEvent
} from '@/utils/posthog'
import { isTrackingEnabled, usePrivacyStore } from '@/utils/privacy-store'
import { infoToast } from '@/utils/toast'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import NetInfo, { useNetInfo } from '@react-native-community/netinfo'
import * as Sentry from '@sentry/react-native'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { onlineManager, QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import {
	SpaceGrotesk_300Light,
	SpaceGrotesk_400Regular,
	SpaceGrotesk_500Medium,
	SpaceGrotesk_600SemiBold,
	SpaceGrotesk_700Bold
} from '@expo-google-fonts/space-grotesk'
import { loadAsync } from 'expo-font'
import * as Application from 'expo-application'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AppState, Platform } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ReducedMotionConfig, ReduceMotion } from 'react-native-reanimated'
import { PostHogProvider } from 'posthog-react-native'
import { env } from '@/env-config'

installDevErrorLogging()

const { queryCache, mutationCache } = createDevQueryCaches()

const queryClient = new QueryClient({
	queryCache,
	mutationCache,
	defaultOptions: {
		queries: {
			networkMode: 'offlineFirst',
			refetchOnWindowFocus: false,
			staleTime: 1000 * 60 * 60,
			gcTime: 1000 * 60 * 60 * 24 * 7
		},
		// Default `online` pauses mutations when NetInfo reports null/false —
		// buttons look pressed/loading but never hit the server.
		mutations: {
			networkMode: 'always'
		}
	}
})

onlineManager.setEventListener(setOnline =>
	NetInfo.addEventListener(state => {
		// `isConnected` is `null` while NetInfo is still resolving; `!!null === false`
		// marks the app offline and freezes every mutation until reconnect.
		setOnline(state.isConnected ?? true)
	})
)

Sentry.init({
	dsn: env.SENTRY_DNC,
	environment: __DEV__ ? 'development' : 'production',
	attachStacktrace: true,
	tracesSampleRate: 1,
	beforeSend: event => (isTrackingEnabled() ? event : null),
	beforeSendTransaction: event => (isTrackingEnabled() ? event : null)
})

export const clientPersister: any = createSyncStoragePersister({
	storage: clientStorage
})

const spaceGrotesk = {
	'SpaceGrotesk-Light': SpaceGrotesk_300Light,
	'SpaceGrotesk-Regular': SpaceGrotesk_400Regular,
	'SpaceGrotesk-Medium': SpaceGrotesk_500Medium,
	'SpaceGrotesk-SemiBold': SpaceGrotesk_600SemiBold,
	'SpaceGrotesk-Bold': SpaceGrotesk_700Bold
}

const AnalyticsLifecycleSync = () => {
	const syncedStartupRef = useRef(false)

	useEffect(() => {
		const subscription = AppState.addEventListener('change', nextState => {
			if (nextState === 'background' || nextState === 'inactive') {
				void flushAnalytics()
			}
		})
		return () => subscription.remove()
	}, [])

	useEffect(() => {
		const trySyncStartup = () => {
			if (syncedStartupRef.current) return
			if (
				!useAuthStore.persist.hasHydrated() ||
				!useCustomizationStore.persist.hasHydrated() ||
				!useFocusStore.persist.hasHydrated() ||
				!useReadingProgressStore.persist.hasHydrated() ||
				!usePrivacyStore.persist.hasHydrated()
			) {
				return
			}

			syncedStartupRef.current = true
			if (!isTrackingEnabled()) {
				applyTrackingPreference(false)
				return
			}
			const authState = useAuthStore.getState()
			const customization = useCustomizationStore.getState()
			const focus = useFocusStore.getState()
			const progress = useReadingProgressStore.getState()
			const nowIso = new Date().toISOString()

			if (authState.user?.email) {
				identifyUser(authState.user, {
					authProvider: authState.lastAuthProvider,
					authType: authState.authType
				})
			}

			const customizationProps = {
				reader_theme: customization.colorScheme.slug,
				reader_theme_title: customization.colorScheme.title,
				reader_font: customization.font.fontFamily,
				reader_font_title: customization.font.title,
				reader_font_size: customization.fontSize,
				reader_line_height: customization.lineHeight,
				reader_padding: customization.padding,
				focus_scroll_speed: focus.scrollSpeed
			}

			registerSuperProperties({
				...customizationProps,
				is_authenticated: Boolean(authState.user?.email),
				...(authState.lastAuthProvider
					? { auth_provider: authState.lastAuthProvider }
					: {})
			})

			syncPersonProperties(
				{
					...customizationProps,
					is_authenticated: Boolean(authState.user?.email),
					last_seen_at: nowIso,
					...(Application.nativeApplicationVersion
						? { app_version: Application.nativeApplicationVersion }
						: {}),
					platform: Platform.OS
				},
				{
					first_seen_at: nowIso,
					...(Application.nativeApplicationVersion
						? { first_seen_app_version: Application.nativeApplicationVersion }
						: {}),
					first_seen_os: Platform.OS
				}
			)

			trackEvent('app_entered', {
				is_authenticated: Boolean(authState.user?.email),
				initial_screen: authState.user ? 'Main' : 'Welcome',
				auth_provider: authState.lastAuthProvider ?? undefined,
				...customizationProps,
				unsynced_reading_sessions_count: progress.history.length
			})
		}

		trySyncStartup()
		const unsubscribers = [
			useAuthStore.persist.onFinishHydration(trySyncStartup),
			useCustomizationStore.persist.onFinishHydration(trySyncStartup),
			useFocusStore.persist.onFinishHydration(trySyncStartup),
			useReadingProgressStore.persist.onFinishHydration(trySyncStartup),
			usePrivacyStore.persist.onFinishHydration(trySyncStartup)
		]

		return () => {
			for (const unsub of unsubscribers) {
				unsub?.()
			}
		}
	}, [])

	return null
}

const AnalyticsProvider = ({ children }: { children: ReactNode }) => {
	if (!posthog) return children
	return (
		<PostHogProvider
			client={posthog}
			autocapture={{
				captureScreens: false,
				captureTouches: false
			}}>
			<AnalyticsLifecycleSync />
			{children}
		</PostHogProvider>
	)
}

const App = () => {
	const { isConnected } = useNetInfo()
	const previousConnected = useRef<boolean | null>(null)
	const [fontsLoaded, setFontsLoaded] = useState(false)
	useEffect(() => {
		let active = true
		const finish = () => {
			if (active) setFontsLoaded(true)
		}
		try {
			loadAsync(spaceGrotesk).then(finish, error => {
				reportError(error, {
					scope: 'app:fonts',
					action: 'Load SpaceGrotesk fonts',
					level: 'warning'
				})
				finish()
			})
		} catch (error) {
			reportError(error, {
				scope: 'app:fonts',
				action: 'Load SpaceGrotesk fonts',
				level: 'warning'
			})
			finish()
		}
		return () => {
			active = false
		}
	}, [])
	useEffect(() => {
		const timer = setTimeout(() => {
			warmReaderFonts()
		}, 350)
		return () => clearTimeout(timer)
	}, [])

	useEffect(() => {
		if (isConnected == null) return
		const wasConnected = previousConnected.current
		previousConnected.current = isConnected
		if (wasConnected === true && isConnected === false) {
			infoToast('You are offline, some features may not work')
		}
	}, [isConnected])
	if (!fontsLoaded) return null
	return (
		<AnalyticsProvider>
			<PersistQueryClientProvider
				client={queryClient}
				persistOptions={{
					persister: clientPersister,
					// Bust stale featured shape (ShortBook[][] → { genre, books }[])
					buster: '2026-11-13-featured-genre-rows',
					dehydrateOptions: {
						// Paused mutations without mutationFn defaults hang forever after rehydrate.
						shouldDehydrateMutation: () => false,
						// Reader HTML is cached on disk per slug in load-ebook.ts so MMKV stays small.
						shouldDehydrateQuery: query =>
							query.queryKey[0] !== QueryKeys.ebook.key[0]
					}
				}}
				onSuccess={() => {
					void queryClient.resumePausedMutations()
				}}>
				<GestureHandlerRootView
					style={{
						flex: 1
					}}>
					<ReducedMotionConfig mode={ReduceMotion.Never} />
					<BottomSheetModalProvider>
						<AppErrorBoundary>
							<Navigation />
						</AppErrorBoundary>
					</BottomSheetModalProvider>
				</GestureHandlerRootView>
				<Toast />
				<StatusBar style='light' />
			</PersistQueryClientProvider>
		</AnalyticsProvider>
	)
}

export default Sentry.wrap(App)
