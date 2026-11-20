import { useTypedNavigation } from '@/hooks'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import { ProgressScrubber } from '@/screens/reader/components/reader-menu/progress-scrubber'
import { pickContrastForeground } from '@/screens/reader/components/reader-menu/theme-contrast'
import {
	FOCUS_SPEED_MAX,
	FOCUS_SPEED_MIN,
	type FocusStatus,
	formatFocusDuration,
	formatSpeedLabel
} from '@/screens/reader/functions/focus-store'
import type { ReadingProgressType } from '@/screens/reader/functions/useReadingProgress/useReadingProgress'
import {
	ArrowLeft,
	CaseSensitive,
	ListOrdered,
	Pause,
	Play
} from '@/shared/icons/react-native'
import type { FunctionType } from '@/shared/types'
import { AnimatedPress, Title } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import type { FC } from 'react'
import { View } from 'react-native'
import { ReduceMotion, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface ReaderMenuProperties {
	visible: boolean
	loading?: boolean
	bookTitle: string
	onChapterIconPress: FunctionType
	onSelectThemeIconPress: FunctionType
	colorScheme: ThemePackType
	bookSlug: string
	readingProgress: ReadingProgressType
	onProgressChange: (value: number) => void
	focusStatus: FocusStatus
	scrollSpeed: number
	liveFocusMs: number
	liveTotalMs: number
	onToggleFocus: () => boolean
	onStepSpeed: (direction: 1 | -1) => void
	onSetSpeed: (speed: number) => void
	onToggleChrome: () => void
	onCloseChrome: () => void
}

const ReaderMenu: FC<ReaderMenuProperties> = ({
	visible = false,
	loading = false,
	onChapterIconPress,
	bookTitle,
	colorScheme,
	readingProgress,
	onProgressChange,
	onSelectThemeIconPress,
	focusStatus,
	scrollSpeed,
	liveFocusMs,
	onToggleFocus,
	onStepSpeed,
	onToggleChrome,
	onCloseChrome
}) => {
	const { navigate } = useTypedNavigation()
	const { top, bottom } = useSafeAreaInsets()
	const palette = colorScheme.colorPalette
	const textColor = palette.text
	const surface = palette.background.darker
	const buttonFill = palette.background.lighter
	const borderColor = palette.background.normal
	const onPrimary = pickContrastForeground(palette.primary)

	const fadeAnimation = useAnimatedStyle(() => ({
		opacity: withTiming(visible ? 1 : 0, {
			duration: 160,
			reduceMotion: ReduceMotion.Never
		})
	}))

	const bottomDeckAnimation = useAnimatedStyle(() => ({
		opacity: withTiming(visible ? 1 : 0, {
			duration: 180,
			reduceMotion: ReduceMotion.Never
		}),
		transform: [
			{
				translateY: withTiming(visible ? 0 : 18, {
					duration: 180,
					reduceMotion: ReduceMotion.Never
				})
			}
		]
	}))

	const chapterName = readingProgress.chapter?.title || bookTitle || ''
	const isFocusRunning = focusStatus === 'running'
	const showTimer = focusStatus !== 'idle'
	const canDecreaseSpeed = scrollSpeed > FOCUS_SPEED_MIN
	const canIncreaseSpeed = scrollSpeed < FOCUS_SPEED_MAX

	const focusButtonLabel = isFocusRunning
		? 'Pause Focus'
		: focusStatus === 'paused' || liveFocusMs >= 1000
			? 'Resume Focus'
			: 'Start Focus'

	const focusLabelColor = isFocusRunning ? onPrimary : textColor

	return (
		<View
			pointerEvents='box-none'
			style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>
			{!loading && (
				<AnimatedView
					pointerEvents={visible ? 'auto' : 'none'}
					style={[
						fadeAnimation,
						{
							position: 'absolute',
							top: 0,
							left: 0,
							right: 0,
							zIndex: 55,
							paddingTop: top,
							backgroundColor: surface,
							borderBottomWidth: 1,
							borderBottomColor: buttonFill,
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'space-between'
						}
					]}>
					<AnimatedPress
						haptic='light'
						pressScale={0.9}
						pressTranslateY={1}
						hitSlop={6}
						onPress={() => navigate('Library')}
						style={{ paddingVertical: 8, paddingHorizontal: 12 }}>
						<ArrowLeft width={26} height={26} color={textColor} />
					</AnimatedPress>
					<View style={{ flexDirection: 'row', alignItems: 'center' }}>
						<AnimatedPress
							haptic='light'
							pressScale={0.9}
							pressTranslateY={1}
							hitSlop={6}
							onPress={onChapterIconPress}
							style={{ paddingVertical: 8, paddingHorizontal: 12 }}>
							<ListOrdered width={26} height={26} color={textColor} />
						</AnimatedPress>
						<AnimatedPress
							haptic='light'
							pressScale={0.9}
							pressTranslateY={1}
							hitSlop={6}
							onPress={onSelectThemeIconPress}
							style={{ paddingVertical: 8, paddingHorizontal: 12 }}>
							<CaseSensitive width={26} height={26} color={textColor} />
						</AnimatedPress>
					</View>
				</AnimatedView>
			)}

			{!loading && showTimer && (
				<View
					pointerEvents='box-none'
					style={{
						position: 'absolute',
						top,
						left: 0,
						right: 0,
						height: 44,
						zIndex: 56,
						alignItems: 'center',
						justifyContent: 'center'
					}}>
					<AnimatedPress
						haptic='soft'
						pressScale={0.97}
						pressTranslateY={1}
						hitSlop={8}
						onPress={onToggleChrome}>
						<Title
							weight='semiBold'
							size='md'
							color={textColor}
							style={{ fontVariant: ['tabular-nums'] }}>
							{formatFocusDuration(liveFocusMs)}
						</Title>
					</AnimatedPress>
				</View>
			)}

			<AnimatedView
				pointerEvents={visible ? 'auto' : 'none'}
				style={[
					bottomDeckAnimation,
					{
						position: 'absolute',
						zIndex: 50,
						left: 0,
						right: 0,
						bottom: 0,
						paddingHorizontal: 16,
						paddingTop: 14,
						paddingBottom: Math.max(bottom, 12),
						borderTopLeftRadius: 16,
						borderTopRightRadius: 16,
						borderTopWidth: 1,
						borderColor: buttonFill,
						backgroundColor: surface
					}
				]}>
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
						marginBottom: 8
					}}>
					<Title
						numberOfLines={1}
						weight='semiBold'
						size='sm'
						color={textColor}
						style={{ flex: 1, marginRight: 10 }}>
						{chapterName}
					</Title>
					<Title
						weight='bold'
						size='sm'
						color={textColor}
						style={{ fontVariant: ['tabular-nums'] }}>
						{readingProgress.progress.toFixed(1)}%
					</Title>
				</View>

				<ProgressScrubber
					progressPercent={readingProgress.progress}
					trackColor={buttonFill}
					fillColor={palette.primary}
					thumbBorderColor={surface}
					tooltipColor={textColor}
					tooltipTextColor={pickContrastForeground(textColor)}
					onSeekCommit={onProgressChange}
				/>

				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 10,
						marginTop: 12
					}}>
					<AnimatedPress
						haptic='medium'
						pressScale={0.97}
						pressTranslateY={1}
						onPress={() => {
							const started = onToggleFocus()
							if (started) {
								onCloseChrome()
							}
						}}
						style={{
							flex: 1,
							borderRadius: 8,
							borderWidth: 1,
							borderColor,
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 8,
							paddingVertical: 10,
							paddingHorizontal: 16,
							backgroundColor: isFocusRunning ? palette.primary : buttonFill
						}}>
						{isFocusRunning ? (
							<Pause width={18} height={18} color={focusLabelColor} />
						) : (
							<Play width={18} height={18} color={focusLabelColor} />
						)}
						<Title weight='semiBold' size='lg' color={focusLabelColor}>
							{focusButtonLabel}
						</Title>
					</AnimatedPress>

					<View
						style={{
							borderRadius: 8,
							borderWidth: 1,
							borderColor,
							flexDirection: 'row',
							alignItems: 'center',
							paddingHorizontal: 4,
							backgroundColor: buttonFill
						}}>
						<AnimatedPress
							haptic='selection'
							pressScale={0.9}
							pressTranslateY={1}
							hitSlop={4}
							disabled={!canDecreaseSpeed}
							onPress={() => onStepSpeed(-1)}
							accessibilityRole='button'
							accessibilityLabel='Decrease reading speed'
							style={{
								paddingVertical: 8,
								paddingHorizontal: 10,
								opacity: canDecreaseSpeed ? 1 : 0.35
							}}>
							<Title weight='semiBold' size='lg' color={textColor}>
								−
							</Title>
						</AnimatedPress>
						<Title
							weight='bold'
							size='md'
							color={textColor}
							style={{
								minWidth: 48,
								textAlign: 'center',
								fontVariant: ['tabular-nums']
							}}>
							{formatSpeedLabel(scrollSpeed)}
						</Title>
						<AnimatedPress
							haptic='selection'
							pressScale={0.9}
							pressTranslateY={1}
							hitSlop={4}
							disabled={!canIncreaseSpeed}
							onPress={() => onStepSpeed(1)}
							accessibilityRole='button'
							accessibilityLabel='Increase reading speed'
							style={{
								paddingVertical: 8,
								paddingHorizontal: 10,
								opacity: canIncreaseSpeed ? 1 : 0.35
							}}>
							<Title weight='semiBold' size='lg' color={textColor}>
								+
							</Title>
						</AnimatedPress>
					</View>
				</View>
			</AnimatedView>
		</View>
	)
}

export default ReaderMenu
