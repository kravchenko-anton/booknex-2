import type { TypeRootStackParameterListType } from '@/navigation/navigation-types'
import {
	CommonActions,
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
			if (tabRoots.has(name) && !routeNames.includes(name)) {
				navigation.dispatch(
					CommonActions.navigate({
						name: 'Main',
						params: {
							screen: name,
							params: { screen: name }
						}
					})
				)
				return
			}
			const go = navigation.navigate as (screen: string, next?: object) => void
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
