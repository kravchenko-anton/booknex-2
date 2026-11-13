import api from '@/api'
import { authRoutes } from '@/navigation/auth-routes'
import BottomMenu from '@/navigation/bottom-menu/bottom-menu'
import { fullScreenModalRoutes, modalRoutes } from '@/navigation/modal-routes'
import type { TypeRootStackParameterListType } from '@/navigation/navigation-types'
import { routes } from '@/navigation/user-routes'
import { getRefreshToken } from '@/screens/auth/store/auth-helper'
import { useAuthStore } from '@/screens/auth/store/auth-store'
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
import {
	initialWindowMetrics,
	SafeAreaProvider
} from 'react-native-safe-area-context'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

const authRequiredRoutes = new Set(routes.map(route => route.name))
const Stack = createNativeStackNavigator<TypeRootStackParameterListType>()

const noBottomMenuRoutes = new Set([
	'Reader',
	'BookImpression',
	'Search',
	'CreateNote',
	'Note'
])

const Navigation: FC = () => {
	const [initialHistory] = useState(useReadingProgressStore.getState().history) // eslint-disable-line
	const latestHistory = historyByLatestSorting(initialHistory).find(
		h => h.startFromReadingScreen
	)
	const { user, logout } = useAuthStore(
		useShallow(state => ({
			user: state.user,
			logout: state.logout
		}))
	)
	const { mutateAsync: syncHistory } = useMutation({
		mutationKey: MutationKeys.user.syncHistory,
		mutationFn: (dto: ReadingHistory[]) => api.user.syncHistory(dto)
	})
	const [currentRoute, setCurrentRoute] = useState<
		keyof TypeRootStackParameterListType | undefined
	>(user ? (latestHistory?.bookSlug ? 'Reader' : 'Featured') : 'Welcome')

	const navReference =
		useNavigationContainerRef<TypeRootStackParameterListType>()

	const checkRefreshToken = async (
		route: keyof TypeRootStackParameterListType
	) => {
		if (!route || !authRequiredRoutes.has(route)) return
		const refreshToken = await getRefreshToken()
		if (!refreshToken && user) logout()
	}

	useEffect(() => {
		const listener = navReference.addListener('state', () => {
			const route = navReference.getCurrentRoute()
				?.name as keyof TypeRootStackParameterListType

			setCurrentRoute(route)
			checkRefreshToken(route)
		})

		return () => navReference.removeListener('state', listener)
	}, [])

	return (
		<SafeAreaProvider
			initialMetrics={initialWindowMetrics}
			style={{
				backgroundColor: Color.background
			}}>
				<NavigationContainer
					ref={navReference}
					fallback={<Loader />}
					onReady={() => {
						if (user && latestHistory?.bookSlug)
							navReference.navigate('Reader', {
								slug: latestHistory.bookSlug,
								initialScrollPosition: latestHistory.scrollPosition
							})
						if (user && initialHistory.length > 0)
							syncHistory(asReadingHistory(initialHistory))
						SplashScreen.hideAsync()
					}}>
					<Stack.Navigator
						id='root'
						screenOptions={{
							animation: 'fade',
							headerShown: false
						}}>
						{[
						...(user
							? routes.map(({ options, ...route }) => (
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
				{user && currentRoute && !noBottomMenuRoutes.has(currentRoute) ? (
					<BottomMenu nav={navReference.navigate} currentRoute={currentRoute} />
				) : null}
		</SafeAreaProvider>
	)
}

export default Navigation
