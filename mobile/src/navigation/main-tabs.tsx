import Book from '@/screens/book/book'
import Featured from '@/screens/featured/featured'
import Genre from '@/screens/genre/genre'
import Library from '@/screens/library/library'
import Profile from '@/screens/profile/profile'
import Reactions from '@/screens/reaction/reactions'
import Search from '@/screens/search/search'
import Settings from '@/screens/settings/settings'
import UpdateRecommendation from '@/screens/update-recommendation/update-recommendation'
import { Color } from '@/shared/colors'
import { useHapticsStore } from '@/utils/haptics'
import { createNativeBottomTabNavigator } from '@bottom-tabs/react-navigation'
import type { NavigatorScreenParams } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import {
	tabHomeByRoot,
	type TabHomeName,
	type TabRootName
} from '@/navigation/tab-homes'
import type { ComponentType } from 'react'
import { Image, Platform, type ImageSourcePropType } from 'react-native'
import type { SFSymbol } from 'sf-symbols-typescript'

type SharedParamList = {
	Book: { slug: string }
	Genre: { slug: string; name: string }
	Settings: undefined
	UpdateRecommendation: undefined
	Reactions: { slug: string }
}

type TabStackParamList = SharedParamList & Record<TabHomeName, undefined>

export type TabParamList = {
	[Route in TabRootName]: NavigatorScreenParams<TabStackParamList> | undefined
}

const stackOptions = {
	headerShown: false,
	animation: 'fade' as const,
	contentStyle: { backgroundColor: Color.background }
}

const rootScreens: Record<TabRootName, ComponentType> = {
	Featured,
	Search,
	Library,
	Profile
}

const createTabStack = (rootName: TabRootName) => {
	const Stack = createNativeStackNavigator<TabStackParamList>()
	const homeName = tabHomeByRoot[rootName]

	const TabStack = () => (
		<Stack.Navigator
			id={rootName}
			initialRouteName={homeName}
			screenOptions={stackOptions}>
			<Stack.Screen name={homeName} component={rootScreens[rootName]} />
			<Stack.Screen
				name='Book'
				component={Book}
				options={{ gestureDirection: 'vertical' }}
			/>
			<Stack.Screen
				name='Genre'
				component={Genre}
				options={{ gestureDirection: 'vertical' }}
			/>
			<Stack.Screen name='Settings' component={Settings} />
			<Stack.Screen
				name='UpdateRecommendation'
				component={UpdateRecommendation}
			/>
			<Stack.Screen name='Reactions' component={Reactions} />
		</Stack.Navigator>
	)

	return TabStack
}

const FeaturedStack = createTabStack('Featured')
const SearchStack = createTabStack('Search')
const LibraryStack = createTabStack('Library')
const ProfileStack = createTabStack('Profile')

const Tab = createNativeBottomTabNavigator<TabParamList>()

const androidIcon = (source: ImageSourcePropType) =>
	Image.resolveAssetSource(source)

const tabIcon = (
	symbol: SFSymbol,
	selected: SFSymbol,
	source: ImageSourcePropType
) => {
	return ({ focused }: { focused: boolean }) =>
		Platform.OS === 'ios'
			? { sfSymbol: focused ? selected : symbol }
			: androidIcon(source)
}

const MainTabs = () => {
	const hapticsEnabled = useHapticsStore(state => state.enabled)

	return (
		<Tab.Navigator
			id={undefined}
			initialRouteName='Featured'
			backBehavior='history'
			labeled
			translucent
			hapticFeedbackEnabled={hapticsEnabled}
		minimizeBehavior='never'
		tabBarActiveTintColor={Color.white}
		tabBarInactiveTintColor='rgba(244, 243, 242, 0.55)'
		activeIndicatorColor={Color.white}
		screenOptions={{
			sceneStyle: { backgroundColor: Color.background }
		}}>
		<Tab.Screen
			name='Featured'
			component={FeaturedStack}
			options={{
				tabBarLabel: 'Home',
				tabBarIcon: tabIcon(
					'house',
					'house.fill',
					require('../../assets/tabs/house.png')
				)
			}}
			listeners={({ navigation, route }) => ({
				tabPress: () => {
					const state = navigation.getState()
					if (state.routes[state.index]?.key !== route.key) return
					navigation.navigate('Featured', { screen: 'FeaturedHome' })
				}
			})}
		/>
		<Tab.Screen
			name='Search'
			component={SearchStack}
			options={{
				tabBarLabel: 'Search',
				tabBarIcon: tabIcon(
					'magnifyingglass',
					'magnifyingglass',
					require('../../assets/tabs/search.png')
				)
			}}
			listeners={({ navigation, route }) => ({
				tabPress: () => {
					const state = navigation.getState()
					if (state.routes[state.index]?.key !== route.key) return
					navigation.navigate('Search', { screen: 'SearchHome' })
				}
			})}
		/>
		<Tab.Screen
			name='Profile'
			component={ProfileStack}
			options={{
				tabBarLabel: 'Profile',
				tabBarIcon: tabIcon(
					'person',
					'person.fill',
					require('../../assets/tabs/person.png')
				)
			}}
			listeners={({ navigation, route }) => ({
				tabPress: () => {
					const state = navigation.getState()
					if (state.routes[state.index]?.key !== route.key) return
					navigation.navigate('Profile', { screen: 'ProfileHome' })
				}
			})}
		/>
		<Tab.Screen
			name='Library'
			component={LibraryStack}
			options={{
				tabBarLabel: 'Library',
				role: 'prominent',
				tabBarIcon: tabIcon(
					'bookmark',
					'bookmark.fill',
					require('../../assets/tabs/bookmark.png')
				)
			}}
			listeners={({ navigation, route }) => ({
				tabPress: () => {
					const state = navigation.getState()
					if (state.routes[state.index]?.key !== route.key) return
					navigation.navigate('Library', { screen: 'LibraryHome' })
				}
			})}
		/>
	</Tab.Navigator>
	)
}

export default MainTabs

