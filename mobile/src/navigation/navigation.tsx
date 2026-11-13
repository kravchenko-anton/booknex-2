import api from '@/api'
import { authRoutes } from '@/navigation/auth-routes'
import MainTabs from '@/navigation/main-tabs'
import { fullScreenModalRoutes, modalRoutes } from '@/navigation/modal-routes'
import type { TypeRootStackParameterListType } from '@/navigation/navigation-types'
import { routes } from '@/navigation/user-routes'
import { getRefreshToken } from '@/screens/auth/store/auth-helper'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { posthog } from '@/utils/posthog'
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
import { useMutation } from '@tanstack/react-query'
import type { ReadingHistory } from '@/shared/api-client'
import { Color } from '@/shared/colors'
import { MutationKeys } from '@/shared/utils/query-keys'
import * as SplashScreen from 'expo-splash-screen'
import { type FC, useEffect, useState } from 'react'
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
	const clearHistory = useReadingProgressStore(state => state.clearHistory)
	const { mutateAsync: syncHistory } = useMutation({
		mutationKey: MutationKeys.user.syncHistory,
		mutationFn: (dto: ReadingHistory[]) => api.user.syncHistory(dto),
		onSuccess: () => {
			clearHistory()
		}
	})
	const navReference =
		useNavigationContainerRef<TypeRootStackParameterListType>()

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
						const route = navReference.getCurrentRoute()
						if (route?.name) posthog?.screen(route.name)
					}}
					onReady={() => {
						const route = navReference.getCurrentRoute()
						if (route?.name) posthog?.screen(route.name)
						if (user && latestHistory?.bookSlug)
							navReference.navigate('Reader', {
								slug: latestHistory.bookSlug,
								initialScrollPosition: latestHistory.scrollPosition
							})
						if (user && initialHistory.length > 0) {
							void syncHistory(asReadingHistory(initialHistory))
						}
						SplashScreen.hideAsync()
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
