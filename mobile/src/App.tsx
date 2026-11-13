import Navigation from '@/navigation/navigation'
import Toast from '@/ui/toast'
import { clientStorage } from '@/utils/mmkv-wrapper'
import { infoToast } from '@/utils/toast'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import NetInfo, { useNetInfo } from '@react-native-community/netinfo'
import * as Sentry from '@sentry/react-native'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { onlineManager, QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import Constants from 'expo-constants'
import { createMMKV } from 'react-native-mmkv'
import { env } from '@/env-config'

const createMemoryStorage = () => {
	const map = new Map<string, string>()
	return {
		set: (key: string, value: string | number | boolean) => {
			map.set(key, String(value))
		},
		getString: (key: string) => map.get(key),
		remove: (key: string) => {
			map.delete(key)
		}
	}
}

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			networkMode: 'offlineFirst',
			refetchOnWindowFocus: false,
			staleTime: 1000 * 60 * 60,
			gcTime: 1000 * 60 * 60 * 24 * 7
		}
	}
})

onlineManager.setEventListener(setOnline =>
	NetInfo.addEventListener(state => {
		setOnline(!!state.isConnected)
	})
)

// Expo Go has no MMKV native module — use in-memory storage until the
// development build is installed.
export const storage =
	Constants.appOwnership === 'expo'
		? createMemoryStorage()
		: createMMKV({
				id: 'app'
			})

Sentry.init({
	dsn: env.SENTRY_DNC,
	tracesSampleRate: 1
})

export const clientPersister: any = createSyncStoragePersister({
	storage: clientStorage
})

const App = () => {
	const { isConnected } = useNetInfo()
	useEffect(() => {
		if (!isConnected) infoToast('You are online, some features may not work')
	}, [isConnected])
	return (
		<PersistQueryClientProvider
			client={queryClient}
			persistOptions={{ persister: clientPersister }}>
			<GestureHandlerRootView
				style={{
					flex: 1
				}}>
				<BottomSheetModalProvider>
					<Navigation />
				</BottomSheetModalProvider>
			</GestureHandlerRootView>
			<Toast />
			<StatusBar style='light' />
		</PersistQueryClientProvider>
	)
}

export default Sentry.wrap(App)
