import api from '@/api'
import { authRoutes } from '@/navigation/auth-routes'
import MainTabs from '@/navigation/main-tabs'
import { fullScreenModalRoutes, modalRoutes } from '@/navigation/modal-routes'
import type { TypeRootStackParameterListType } from '@/navigation/navigation-types'
import { routes } from '@/navigation/user-routes'
import { getRefreshToken } from '@/screens/auth/store/auth-helper'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { normalizeScreenName, trackScreen } from '@/utils/posthog'
import { useShallow } from 'zustand/react/shallow'
import {
	asReadingHistory,
	useReadingProgressStore
} from '@/screens/reader/functions/useReadingProgress/progress-store'
import { Loader } from '@/ui'
import { historyByLatestSorting } from '@/utils'
import {
	NavigationContainer,
	useNavigationContainerRef
} from '@react-navigation/native'
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ReadingHistory } from '@/shared/api-client'
import { Color } from '@/shared/colors'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import * as SplashScreen from 'expo-splash-screen'
import { type FC, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import {
	initialWindowMetrics,
	SafeAreaProvider
} from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

const authRequiredRoutes = new Set(routes.map(route => route.name))

type AppStackParams = TypeRootStackParameterListType & {
	Main: undefined
}

const Stack = createNativeStackNavigator<AppStackParams>()

const screensAboveTabs = new Set<keyof TypeRootStackParameterListType>([
	'Reader',
	'BookImpression'
])

const Navigation: FC = () => {
	const [initialHistory] = useState(useReadingProgressStore.getState().history) // eslint-disable-line
	const latestHistory = historyByLatestSorting(initialHistory).find(
		h => h.startFromReadingScreen
	)
	const { user } = useAuthStore(
		useShallow(state => ({
			user: state.user
		}))
	)
	const [hydrated, setHydrated] = useState(useAuthStore.persist.hasHydrated())
	const queryClient = useQueryClient()
	const clearSyncedHistory = useReadingProgressStore(
		state => state.clearSyncedHistory
	)
	const { mutateAsync: syncHistory } = useMutation({
		mutationKey: MutationKeys.user.syncHistory,
		mutationFn: async (dto: ReadingHistory[]) => {
			await api.user.syncHistory(dto)
			return dto
		},
		onSuccess: dto => {
			clearSyncedHistory(dto.map(item => item.clientSessionId))
			if (dto.length > 0) {
				void queryClient.invalidateQueries({ queryKey: QueryKeys.library })
			}
		}
	})
	const navReference =
		useNavigationContainerRef<TypeRootStackParameterListType>()
	const lastTrackedScreenSignatureRef = useRef<string | null>(null)

	const syncCurrentScreen = useCallback(() => {
		if (!navReference.isReady()) return
		const route = navReference.getCurrentRoute()
		if (!route?.name) return
		const normalizedName = normalizeScreenName(route.name)
		const slug =
			route.params &&
			typeof route.params === 'object' &&
			'slug' in route.params
				? String((route.params as { slug?: unknown }).slug ?? '')
				: ''
		const signature = `${route.key}:${route.name}:${slug}`
		if (lastTrackedScreenSignatureRef.current === signature) return
		lastTrackedScreenSignatureRef.current = signature
		trackScreen(route.name, route.params)
		void import('@/utils/error-tracking').then(({ setCurrentScreen }) =>
			setCurrentScreen(normalizedName, route.params)
		)
	}, [navReference])

	const checkRefreshToken = async (
		route: keyof TypeRootStackParameterListType
	) => {
		if (!useAuthStore.persist.hasHydrated()) return
		if (!route || !authRequiredRoutes.has(route)) return
		const refreshToken = await getRefreshToken()
		const currentUser = useAuthStore.getState().user
		if (!refreshToken && currentUser) useAuthStore.getState().logout()
	}

	useEffect(() => {
		if (useAuthStore.persist.hasHydrated()) {
			setHydrated(true)
			return
		}
		return useAuthStore.persist.onFinishHydration(() => setHydrated(true))
	}, [])

	useEffect(() => {
		const unsubscribe = navReference.addListener('state', () => {
			const route = navReference.getCurrentRoute()
				?.name as keyof TypeRootStackParameterListType

			if (route) checkRefreshToken(route)
		})

		return unsubscribe
	}, [])

	useEffect(() => {
		if (!hydrated) return
		const frame = requestAnimationFrame(() => {
			syncCurrentScreen()
		})
		return () => cancelAnimationFrame(frame)
	}, [hydrated, syncCurrentScreen, user])

	if (!hydrated) return null

	return (
		<SafeAreaProvider
			initialMetrics={initialWindowMetrics}
			style={{
				flex: 1,
				backgroundColor: Color.background
			}}>
			<View style={{ flex: 1 }}>
				<NavigationContainer
					ref={navReference}
					fallback={<Loader />}
					onStateChange={() => {
						syncCurrentScreen()
					}}
					onReady={() => {
						syncCurrentScreen()
						if (user && latestHistory?.bookSlug)
							navReference.navigate('Reader', {
								slug: latestHistory.bookSlug,
								initialScrollPosition: latestHistory.scrollPosition
							})
						if (user && initialHistory.length > 0) {
							void syncHistory(asReadingHistory(initialHistory)).catch(
								async error => {
									const { reportError } = await import(
										'@/utils/error-tracking'
									)
									reportError(error, {
										scope: 'navigation:sync-history',
										action: 'Sync reading history on startup',
										level: 'warning'
									})
								}
							)
						}
						void SplashScreen.hideAsync().catch(async error => {
							const { reportError } = await import('@/utils/error-tracking')
							reportError(error, {
								scope: 'navigation:splash',
								action: 'Hide splash screen',
								level: 'warning'
							})
						})
					}}>
					<Stack.Navigator
						id='root'
						key={user ? 'user' : 'auth'}
						initialRouteName={user ? 'Main' : 'Welcome'}
						screenOptions={{
							animation: 'fade',
							headerShown: false
						}}>
						{[
							...(user
								? [
										<Stack.Screen
											key='Main'
											name='Main'
											component={MainTabs}
											options={{
												contentStyle: {
													backgroundColor: Color.background
												}
											}}
										/>,
										...routes
											.filter(route => screensAboveTabs.has(route.name))
											.map(({ options, ...route }) => (
												<Stack.Screen
													key={route.name}
													getId={
														route.name === 'Reader'
															? ({ params }) =>
																	(
																		params as
																			| { slug?: string }
																			| undefined
																	)?.slug
															: undefined
													}
													options={
														{
															contentStyle: {
																backgroundColor: Color.background
															},
															...options
														} as NativeStackNavigationOptions
													}
													{...route}
												/>
											))
									]
								: authRoutes.map(({ options, ...route }) => (
										<Stack.Screen
											key={route.name}
											options={
												{
													contentStyle: {
														backgroundColor: Color.background
													},
													...options
												} as NativeStackNavigationOptions
											}
											{...route}
										/>
									))),
							...modalRoutes.map(({ options, ...route }) => (
								<Stack.Screen
									key={route.name}
									options={
										{
											presentation: 'transparentModal',
											...options
										} as NativeStackNavigationOptions
									}
									{...route}
								/>
							)),
							...fullScreenModalRoutes.map(({ options, ...route }) => (
								<Stack.Screen
									key={route.name}
									options={
										{
											presentation: 'fullScreenModal',
											animation: 'flip',
											contentStyle: {
												backgroundColor: Color.background
											},
											...options
										} as NativeStackNavigationOptions
									}
									{...route}
								/>
							))
						]}
					</Stack.Navigator>
				</NavigationContainer>
			</View>
		</SafeAreaProvider>
	)
}

export default Navigation
