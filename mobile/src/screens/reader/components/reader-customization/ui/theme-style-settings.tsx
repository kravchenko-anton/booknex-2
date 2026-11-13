import {
	themePack,
	type ThemePackType
} from '@/screens/reader/components/reader-customization/theme-pack'
import { Color } from '@/shared/colors'
import { AnimatedPress, Title } from '@/ui'
import { trackMetric } from '@/utils/metrics'
import { useEffect, useRef, type FC } from 'react'
import { FlatList } from 'react-native-gesture-handler'

//TODO: проверить на краши
interface ThemeStyleSettingsProperties {
	changeTheme: (slug: string) => void
	colorScheme: ThemePackType
}
export const ThemeStyleSettings: FC<ThemeStyleSettingsProperties> = ({
	changeTheme,
	colorScheme
}) => {
	const reference = useRef<FlatList>(null)
	useEffect(() => {
		// scroll to active theme
		const activeThemeIndex = themePack.findIndex(
			theme => theme.slug === colorScheme.slug
		)
		if (activeThemeIndex !== -1) {
			reference.current?.scrollToIndex({
				index: activeThemeIndex,
				animated: true
			})
		}
	}, [reference])
	return (
		<FlatList
			horizontal
			ref={reference}
			className='mt-4'
			showsHorizontalScrollIndicator={false}
			data={themePack}
			contentContainerStyle={{
				paddingHorizontal: 8
			}}
			renderItem={({ item: theme }) => (
				<AnimatedPress
					key={`${theme.slug}-${theme.title}`}
					haptic='selection'
					pressScale={0.95}
					pressTranslateY={1}
					className='mb-4 mr-2 rounded border-[1px] p-1 px-6'
					style={{
						backgroundColor: theme.colorPalette.background.darker,
						borderColor:
							colorScheme.slug === theme.slug
								? colorScheme.colorPalette.primary
								: Color.transparent
					}}
					onPress={() => {
						trackMetric(
							'change-theme',
							1,
							{ theme_slug: theme.slug, theme_title: theme.title },
							{ skipPostHog: true }
						)
						changeTheme(theme.slug)
					}}>
					<Title
						weight='semiBold'
						size={'lg'}
						style={{ color: theme.colorPalette.text }}>
						{theme.title}
					</Title>
				</AnimatedPress>
			)}
			onScrollToIndexFailed={info => {
				const wait = new Promise(resolve => setTimeout(resolve, 500))
				void wait.then(() => {
					reference.current?.scrollToIndex({
						index: info.index,
						animated: true,
						viewPosition: 0.5
					})
				})
			}}
		/>
	)
}
