import { useTypedNavigation } from '@/hooks'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import { FocusTopPill } from '@/screens/reader/components/reader-menu/focus-top-pill'
import { ProgressScrubber } from '@/screens/reader/components/reader-menu/progress-scrubber'
import {
	getReaderThemeTokens,
	withHexAlpha
} from '@/screens/reader/components/reader-menu/theme-contrast'
import {
	estimateFocusWpm,
	FOCUS_SPEED_MAX,
	FOCUS_SPEED_MIN,
	FOCUS_SPEED_PRESETS,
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
import { AnimatedPress } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { haptics } from '@/utils/haptics'
import type { FC } from 'react'
import { Text, View } from 'react-native'
import { ReduceMotion, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg'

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
	liveTotalMs,
	onToggleFocus,
	onStepSpeed,
	onSetSpeed,
	onToggleChrome,
	onCloseChrome
}) => {
	const { navigate } = useTypedNavigation()
	const { top, bottom } = useSafeAreaInsets()
	const theme = getReaderThemeTokens(colorScheme)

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
	const chapterLeft = Math.max(
		0,
		100 - (readingProgress.chapter?.progress || 0)
	)
	const isFocusRunning = focusStatus === 'running'
	const canDecreaseSpeed = scrollSpeed > FOCUS_SPEED_MIN
	const canIncreaseSpeed = scrollSpeed < FOCUS_SPEED_MAX

	const sessionFocusPercentage =
		liveTotalMs > 0
			? Math.min(100, Math.round((liveFocusMs / liveTotalMs) * 100))
			: 0

	const focusButtonLabel = isFocusRunning
		? 'Pause Focus'
		: focusStatus === 'paused' || liveFocusMs >= 1000
			? 'Resume Focus'
			: 'Start Focus'

	const topRowOffset = Math.max(top, 10) + 2
	const topBackdropHeight = topRowOffset + 54

	return (
		<View
			pointerEvents='box-none'
			style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>
			{/* Subtle top fade behind the persistent Focus Pill and header controls */}
			{!loading && (
				<View
					pointerEvents='none'
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						right: 0,
						height: topBackdropHeight,
						zIndex: 40
					}}>
					<Svg width='100%' height='100%'>
						<Defs>
							<LinearGradient id='readerTopFade' x1='0' y1='0' x2='0' y2='1'>
								<Stop
									offset='0%'
									stopColor={theme.pageBg}
									stopOpacity={visible ? '0.96' : '0.88'}
								/>
								<Stop
									offset='62%'
									stopColor={theme.pageBg}
									stopOpacity={visible ? '0.7' : '0.45'}
								/>
								<Stop offset='100%' stopColor={theme.pageBg} stopOpacity='0' />
							</LinearGradient>
						</Defs>
						<Rect x='0' y='0' width='100%' height='100%' fill='url(#readerTopFade)' />
					</Svg>
				</View>
			)}

			{/* Persistent Top Header Row: Left Back | Centered Focus Pill | Right Chapters + Aa */}
			{!loading && (
				<View
					pointerEvents='box-none'
					style={{
						position: 'absolute',
						top: topRowOffset,
						left: 0,
						right: 0,
						height: 42,
						zIndex: 55,
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
						paddingHorizontal: 14
					}}>
					<AnimatedView
						pointerEvents={visible ? 'auto' : 'none'}
						style={fadeAnimation}>
						<AnimatedPress
							haptic='light'
							pressScale={0.88}
							pressTranslateY={1}
							hitSlop={8}
							onPress={() => navigate('Library')}
							style={{
								width: 38,
								height: 38,
								borderRadius: 19,
								alignItems: 'center',
								justifyContent: 'center',
								backgroundColor: theme.surfaceElevated,
								borderWidth: 1,
								borderColor: theme.surfaceBorder,
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: theme.isDark ? 0.3 : 0.08,
								shadowRadius: 6,
								elevation: 3
							}}>
							<ArrowLeft width={20} height={20} color={theme.textPrimary} />
						</AnimatedPress>
					</AnimatedView>

					<AnimatedView
						pointerEvents={visible ? 'auto' : 'none'}
						style={fadeAnimation}>
						<View
							style={{
								height: 38,
								borderRadius: 19,
								flexDirection: 'row',
								alignItems: 'center',
								paddingHorizontal: 4,
								backgroundColor: theme.surfaceElevated,
								borderWidth: 1,
								borderColor: theme.surfaceBorder,
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: theme.isDark ? 0.3 : 0.08,
								shadowRadius: 6,
								elevation: 3
							}}>
							<AnimatedPress
								haptic='light'
								pressScale={0.88}
								pressTranslateY={1}
								hitSlop={6}
								onPress={onChapterIconPress}
								style={{
									width: 34,
									height: 30,
									alignItems: 'center',
									justifyContent: 'center'
								}}>
								<ListOrdered
									width={19}
									height={19}
									color={theme.textPrimary}
								/>
							</AnimatedPress>
							<View
								style={{
									width: 1,
									height: 16,
									backgroundColor: theme.surfaceBorder
								}}
							/>
							<AnimatedPress
								haptic='light'
								pressScale={0.88}
								pressTranslateY={1}
								hitSlop={6}
								onPress={onSelectThemeIconPress}
								style={{
									width: 34,
									height: 30,
									alignItems: 'center',
									justifyContent: 'center'
								}}>
								<CaseSensitive
									width={21}
									height={21}
									color={theme.textPrimary}
								/>
							</AnimatedPress>
						</View>
					</AnimatedView>

					<View
						pointerEvents='box-none'
						style={{
							position: 'absolute',
							left: 0,
							right: 0,
							alignItems: 'center',
							justifyContent: 'center'
						}}>
						<FocusTopPill
							focusStatus={focusStatus}
							liveFocusMs={liveFocusMs}
							scrollSpeed={scrollSpeed}
							theme={theme}
							onToggleFocus={onToggleFocus}
							onPillPress={onToggleChrome}
						/>
					</View>
				</View>
			)}

			{/* Redesigned Floating Bottom Reader & Focus Deck */}
			<AnimatedView
				pointerEvents={visible ? 'auto' : 'none'}
				style={[
					bottomDeckAnimation,
					{
						position: 'absolute',
						zIndex: 50,
						left: 14,
						right: 14,
						bottom: Math.max(bottom, 12) + 4,
						borderRadius: 24,
						paddingHorizontal: 16,
						paddingTop: 14,
						paddingBottom: 14,
						backgroundColor: theme.surfaceElevated,
						borderWidth: 1,
						borderColor: theme.surfaceBorder,
						shadowColor: '#000',
						shadowOffset: { width: 0, height: 8 },
						shadowOpacity: theme.isDark ? 0.38 : 0.14,
						shadowRadius: 18,
						elevation: 10
					}
				]}>
				{/* Header: Chapter Name + Book Progress Badge */}
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between'
					}}>
					<Text
						numberOfLines={1}
						style={{
							flex: 1,
							marginRight: 10,
							color: theme.textPrimary,
							fontSize: 14.5,
							fontWeight: '600'
						}}>
						{chapterName}
					</Text>
					<View
						style={{
							paddingHorizontal: 8,
							paddingVertical: 3,
							borderRadius: 8,
							backgroundColor: theme.chipBg
						}}>
						<Text
							style={{
								color: theme.textPrimary,
								fontSize: 12,
								fontWeight: '700',
								fontVariant: ['tabular-nums']
							}}>
							{readingProgress.progress.toFixed(1)}%
						</Text>
					</View>
				</View>

				{/* Sub-row: Chapter Remaining + Session Focus Ratio */}
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
						marginTop: 4,
						marginBottom: 8
					}}>
					<Text
						numberOfLines={1}
						style={{
							color: theme.textMuted,
							fontSize: 11.5,
							fontWeight: '500'
						}}>
						{chapterLeft.toFixed(1)}% left in chapter
					</Text>

					{liveTotalMs > 0 || focusStatus !== 'idle' ? (
						<View style={{ flexDirection: 'row', alignItems: 'center' }}>
							<View
								style={{
									width: 6,
									height: 6,
									borderRadius: 3,
									marginRight: 5,
									backgroundColor: isFocusRunning
										? theme.activeDotColor
										: theme.accentBg
								}}
							/>
							<Text
								numberOfLines={1}
								style={{
									color: theme.textMuted,
									fontSize: 11.5,
									fontWeight: '600',
									fontVariant: ['tabular-nums']
								}}>
								{sessionFocusPercentage}% focus ·{' '}
								{formatFocusDuration(liveFocusMs)} /{' '}
								{formatFocusDuration(liveTotalMs)}
							</Text>
						</View>
					) : (
						<Text
							numberOfLines={1}
							style={{
								color: theme.textMuted,
								fontSize: 11.5,
								fontWeight: '500'
							}}>
							Focus timer ready · {estimateFocusWpm(scrollSpeed)} wpm
						</Text>
					)}
				</View>

				{/* Custom Interactive Progress Scrubber */}
				<ProgressScrubber
					progressPercent={readingProgress.progress}
					theme={theme}
					onSeekCommit={onProgressChange}
				/>

				{/* Primary Action Row: Focus CTA + Speed Stepper */}
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 10,
						marginTop: 10
					}}>
					<AnimatedPress
						haptic='medium'
						pressScale={0.97}
						pressTranslateY={0}
						onPress={() => {
							const started = onToggleFocus()
							if (started) {
								onCloseChrome()
							}
						}}
						style={{
							flex: 1,
							height: 46,
							borderRadius: 15,
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 8,
							backgroundColor: isFocusRunning
								? theme.accentSoftBg
								: theme.accentBg,
							borderWidth: isFocusRunning ? 1 : 0,
							borderColor: withHexAlpha(theme.accentBg, 0.5)
						}}>
						{isFocusRunning ? (
							<Pause width={16} height={16} color={theme.textPrimary} />
						) : (
							<Play width={16} height={16} color={theme.accentFg} />
						)}
						<Text
							numberOfLines={1}
							style={{
								color: isFocusRunning ? theme.textPrimary : theme.accentFg,
								fontSize: 14,
								fontWeight: '700'
							}}>
							{focusButtonLabel}
						</Text>
					</AnimatedPress>

					<View
						style={{
							height: 46,
							borderRadius: 15,
							flexDirection: 'row',
							alignItems: 'center',
							paddingHorizontal: 4,
							backgroundColor: theme.chipBg,
							borderWidth: 1,
							borderColor: theme.surfaceBorder
						}}>
						<AnimatedPress
							haptic='selection'
							pressScale={0.86}
							pressTranslateY={0}
							hitSlop={4}
							disabled={!canDecreaseSpeed}
							onPress={() => onStepSpeed(-1)}
							accessibilityRole='button'
							accessibilityLabel='Decrease reading speed'
							style={{
								width: 34,
								height: 38,
								alignItems: 'center',
								justifyContent: 'center',
								opacity: canDecreaseSpeed ? 1 : 0.35
							}}>
							<Svg width={15} height={15} viewBox='0 0 24 24' fill='none'>
								<Path
									d='M5 12h14'
									stroke={theme.textPrimary}
									strokeWidth={2.4}
									strokeLinecap='round'
								/>
							</Svg>
						</AnimatedPress>

						<View style={{ minWidth: 56, alignItems: 'center', paddingHorizontal: 2 }}>
							<Text
								style={{
									color: theme.textPrimary,
									fontSize: 13.5,
									fontWeight: '700',
									fontVariant: ['tabular-nums']
								}}>
								{formatSpeedLabel(scrollSpeed)}
							</Text>
							<Text
								style={{
									color: theme.textMuted,
									fontSize: 9.5,
									fontWeight: '600',
									fontVariant: ['tabular-nums']
								}}>
								{estimateFocusWpm(scrollSpeed)} wpm
							</Text>
						</View>

						<AnimatedPress
							haptic='selection'
							pressScale={0.86}
							pressTranslateY={0}
							hitSlop={4}
							disabled={!canIncreaseSpeed}
							onPress={() => onStepSpeed(1)}
							accessibilityRole='button'
							accessibilityLabel='Increase reading speed'
							style={{
								width: 34,
								height: 38,
								alignItems: 'center',
								justifyContent: 'center',
								opacity: canIncreaseSpeed ? 1 : 0.35
							}}>
							<Svg width={15} height={15} viewBox='0 0 24 24' fill='none'>
								<Path
									d='M12 5v14M5 12h14'
									stroke={theme.textPrimary}
									strokeWidth={2.4}
									strokeLinecap='round'
								/>
							</Svg>
						</AnimatedPress>
					</View>
				</View>

				{/* Quick Speed Preset Chips */}
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 6,
						marginTop: 10
					}}>
					{FOCUS_SPEED_PRESETS.map(preset => {
						const active = Math.abs(scrollSpeed - preset) < 0.01
						return (
							<AnimatedPress
								key={preset}
								haptic='selection'
								pressScale={0.93}
								pressTranslateY={0}
								onPress={() => onSetSpeed(preset)}
								style={{
									flex: 1,
									height: 30,
									borderRadius: 10,
									alignItems: 'center',
									justifyContent: 'center',
									backgroundColor: active ? theme.accentBg : theme.chipBg
								}}>
								<Text
									style={{
										color: active ? theme.accentFg : theme.textMuted,
										fontSize: 12,
										fontWeight: active ? '700' : '600',
										fontVariant: ['tabular-nums']
									}}>
									{formatSpeedLabel(preset)}
								</Text>
							</AnimatedPress>
						)
					})}
				</View>
			</AnimatedView>
		</View>
	)
}

export default ReaderMenu
