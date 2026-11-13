import type { TypeRootStackParameterListType } from '@/navigation/navigation-types'
import { tabHomeByRoot } from '@/navigation/tab-homes'
import {
	type NavigationProp,
	useNavigation
} from '@react-navigation/native'
import { useCallback, useMemo } from 'react'

const tabRoots = new Set<keyof TypeRootStackParameterListType>([
	'Featured',
	'Search',
	'Library',
	'Profile'
])

export const useTypedNavigation = () => {
	const navigation =
		useNavigation<NavigationProp<TypeRootStackParameterListType>>()

	const navigate = useCallback(
		(name: keyof TypeRootStackParameterListType, params?: object) => {
			const routeNames = navigation.getState()?.routeNames ?? []
			const go = navigation.navigate as (
				screen: string,
				next?: object,
				options?: object
			) => void

			if (tabRoots.has(name) && !routeNames.includes(name)) {
				const homeScreen =
					tabHomeByRoot[name as keyof typeof tabHomeByRoot]
				go('Main', {
					screen: name,
					params: { screen: homeScreen }
				})
				return
			}
			go(name, params)
		},
		[navigation]
	) as NavigationProp<TypeRootStackParameterListType>['navigate']

	return useMemo(
		() => ({
			...navigation,
			navigate
		}),
		[navigation, navigate]
	)
}
