import { useTypedNavigation } from '@/hooks'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import type { ReadingProgressType } from '@/screens/reader/functions/useReadingProgress/useReadingProgress'
import { AnimatedPress, Title } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { haptics } from '@/utils/haptics'
import Slider from '@react-native-community/slider'
import type { FunctionType } from '@/shared/types'
import { ArrowLeft, CaseSensitive, ListOrdered } from '@/shared/icons/react-native'
import { type FC, useRef } from 'react'
import { View } from 'react-native'
import { ReduceMotion, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface ReaderMenuProperties {
	visible: boolean
	bookTitle: string
	onChapterIconPress: FunctionType
	onSelectThemeIconPress: FunctionType
	colorScheme: ThemePackType
	bookSlug: string
	readingProgress: ReadingProgressType
	onProgressChange: (value: number) => void
}

const ReaderMenu: FC<ReaderMenuProperties> = ({
	visible = false,
	onChapterIconPress,
	bookTitle,
	colorScheme,
	readingProgress,
	onProgressChange,
	onSelectThemeIconPress
}) => {
	const { navigate } = useTypedNavigation()
	const { top, bottom } = useSafeAreaInsets()
	const isSlidingRef = useRef(false)
	const lastNotchRef = useRef(-1)
	const fadeAnimation = useAnimatedStyle(() => ({
		opacity: withTiming(visible ? 1 : 0, {
			duration: 160,
			reduceMotion: ReduceMotion.Never
		})
	}))
	const progressRatio = Math.min(
		Math.max(readingProgress.progress / 100, 0),
		1
	)
	const chapterName = readingProgress.chapter?.title || bookTitle || ''
	const chapterTitle =
		chapterName.slice(0, 35) + (chapterName.length > 35 ? '...' : '')

	return (
		<View
			pointerEvents='box-none'
			style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>
			<AnimatedView
				pointerEvents={visible ? 'box-none' : 'none'}
				className='absolute z-50 w-full border-b-2'
				style={[
					fadeAnimation,
					{
						top: 0,
						left: 0,
						right: 0,
						paddingTop: top,
						backgroundColor: colorScheme.colorPalette.background.darker,
						borderBottomColor: colorScheme.colorPalette.background.lighter
					}
				]}>
				<View className='mt-0 w-full flex-row items-center justify-between px-4 pb-2.5 pt-2.5'>
					<View className='flex-row items-center'>
						<AnimatedPress
							haptic='light'
							pressScale={0.88}
							pressTranslateY={1}
							hitSlop={8}
							onPress={() => navigate('Library')}>
							<ArrowLeft
								width={28}
								height={28}
								color={colorScheme.colorPalette.text}
							/>
						</AnimatedPress>
					</View>
					<View className='flex-row items-center gap-6'>
						<AnimatedPress
							haptic='light'
							pressScale={0.88}
							pressTranslateY={1}
							hitSlop={8}
							onPress={onChapterIconPress}>
							<ListOrdered
								width={28}
								height={28}
								color={colorScheme.colorPalette.text}
							/>
						</AnimatedPress>
						<AnimatedPress
							haptic='light'
							pressScale={0.88}
							pressTranslateY={1}
							hitSlop={8}
							onPress={onSelectThemeIconPress}>
							<CaseSensitive
								width={28}
								height={28}
								color={colorScheme.colorPalette.text}
							/>
						</AnimatedPress>
					</View>
				</View>
			</AnimatedView>

			<AnimatedView
				pointerEvents={visible ? 'auto' : 'none'}
				className='absolute z-50 w-full border-t-2 px-3 pt-3'
				style={[
					fadeAnimation,
					{
						left: 0,
						right: 0,
						bottom: 0,
						paddingBottom: Math.max(bottom, 16),
						backgroundColor: colorScheme.colorPalette.background.darker,
						borderTopColor: colorScheme.colorPalette.background.lighter
					}
				]}>
				<View className='mb-2 flex-row items-end justify-between px-1'>
					<Title size={'sm'} color={colorScheme.colorPalette.text}>
						{chapterTitle}
					</Title>
					<Title size={'sm'} weight='medium' color={colorScheme.colorPalette.text}>
						{readingProgress.progress.toFixed(1)}%
					</Title>
				</View>
				<Slider
					minimumValue={0}
					maximumValue={1}
					step={0.001}
					minimumTrackTintColor={colorScheme.colorPalette.primary}
					thumbTintColor={colorScheme.colorPalette.primary}
					maximumTrackTintColor={
						colorScheme.colorPalette.background.lighter
					}
					value={progressRatio}
					onSlidingStart={value => {
						isSlidingRef.current = true
						lastNotchRef.current = Math.round(value * 20)
						haptics.selection()
					}}
					onValueChange={value => {
						if (!isSlidingRef.current) return
						const notch = Math.round(value * 20)
						if (notch === lastNotchRef.current) return
						lastNotchRef.current = notch
						if (notch === 0 || notch === 20) {
							haptics.light()
						} else {
							haptics.selection()
						}
					}}
					onSlidingComplete={value => {
						isSlidingRef.current = false
						haptics.light()
						onProgressChange(value)
					}}
				/>
				<Title
					size={'ssm'}
					color={colorScheme.colorPalette.text}
					style={{ opacity: 0.7, marginTop: 4, paddingHorizontal: 4 }}>
					{(100 - (readingProgress.chapter?.progress || 0)).toFixed(1)}% left in chapter
				</Title>
			</AnimatedView>
		</View>
	)
}

export default ReaderMenu
