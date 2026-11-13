import type { ParamListBase } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { ComponentType, ReactElement } from 'react'

export type TypeRootStackParameterListType = {
	Book: { slug: string }
	Featured: undefined
	BookImpression: { slug: string }
	Genre: { slug: string; name: string }
	Library: undefined
	Login: undefined
	Register: undefined
	Profile: undefined
	Reactions: { slug: string }
	Welcome: undefined
	Reader: { slug: string; initialScrollPosition: number }
	UpdateRecommendation: undefined
	Search: undefined
	Settings: undefined
	Logout: undefined
}

export type RouteProperties = {
	navigation?: NativeStackNavigationProp<TypeRootStackParameterListType>
}

export interface IRouteType {
	component: ComponentType<RouteProperties>
	name: keyof TypeRootStackParameterListType
	options?: {
		header?: ({
			navigation
		}: {
			navigation: NativeStackNavigationProp<ParamListBase>
		}) => ReactElement
		gestureDirection?: 'horizontal' | 'vertical'
		statusBarHidden?: boolean
	}
}
