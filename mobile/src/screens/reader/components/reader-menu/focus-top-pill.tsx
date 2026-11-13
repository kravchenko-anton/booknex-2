import type { ReaderThemeTokens } from '@/screens/reader/components/reader-menu/theme-contrast'
import { withHexAlpha } from '@/screens/reader/components/reader-menu/theme-contrast'
import {
	type FocusStatus,
	formatFocusDuration,
	formatSpeedLabel
} from '@/screens/reader/functions/focus-store'
import { Pause, Play, Target } from '@/shared/icons/react-native'
import { AnimatedPress } from '@/ui'
import { haptics } from '@/utils/haptics'
import { type FC, useEffect } from 'react'
import { Pressable, Text, View } from 'react-native'
import Animated, {
	Easing,
	cancelAnimation,
	useAnimatedStyle,
	useSharedValue,
	withRepeat,
	withSequence,
	withTiming
} from 'react-native-reanimated'

interface FocusTopPillProperties {
	focusStatus: FocusStatus
	liveFocusMs: number
	scrollSpeed: number
	theme: ReaderThemeTokens
	onToggleFocus: () => void
	onPillPress: () => void
}

export const FocusTopPill: FC<FocusTopPillProperties> = ({
	focusStatus,
	liveFocusMs,
	scrollSpeed,
	theme,
	onToggleFocus,
	onPillPress
}) => {
	const isRunning = focusStatus === 'running'
	const isPaused = focusStatus === 'paused'
	const pulseScale = useSharedValue(1)
	const pulseOpacity = useSharedValue(1)

	useEffect(() => {
		if (!isRunning) {
			cancelAnimation(pulseScale)
			cancelAnimation(pulseOpacity)
			pulseScale.value = withTiming(1, { duration: 180 })
			pulseOpacity.value = withTiming(1, { duration: 180 })
			return
		}
		pulseScale.value = withRepeat(
			withSequence(
				withTiming(1.32, { duration: 850, easing: Easing.inOut(Easing.ease) }),
				withTiming(1, { duration: 850, easing: Easing.inOut(Easing.ease) })
			),
			-1,
			false
		)
		pulseOpacity.value = withRepeat(
			withSequence(
				withTiming(0.45, { duration: 850, easing: Easing.inOut(Easing.ease) }),
				withTiming(1, { duration: 850, easing: Easing.inOut(Easing.ease) })
			),
			-1,
			false
		)
	}, [isRunning, pulseOpacity, pulseScale])

	const dotAnimatedStyle = useAnimatedStyle(() => ({
		transform: [{ scale: pulseScale.value }],
		opacity: pulseOpacity.value
	}))

	const timerLabel =
		focusStatus === 'idle' && liveFocusMs < 1000
			? 'Focus'
			: formatFocusDuration(liveFocusMs)

	return (
		<View
			style={{
				flexDirection: 'row',
				alignItems: 'center',
				height: 38,
				borderRadius: 999,
				paddingLeft: 12,
				paddingRight: 5,
				backgroundColor: theme.surfaceElevated,
				borderWidth: 1,
				borderColor: isRunning
					? withHexAlpha(theme.activeDotColor, 0.5)
					: theme.surfaceBorder,
				shadowColor: '#000000',
				shadowOffset: { width: 0, height: 3 },
				shadowOpacity: theme.isDark ? 0.32 : 0.1,
				shadowRadius: 8,
				elevation: 4
			}}>
			<Pressable
				onPress={() => {
					haptics.soft()
					onPillPress()
				}}
				hitSlop={6}
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					paddingRight: 8,
					height: '100%'
				}}>
				{isRunning || isPaused ? (
					<Animated.View
						style={[
							{
								width: 8,
								height: 8,
								borderRadius: 4,
								marginRight: 7,
								backgroundColor: isRunning
									? theme.activeDotColor
									: theme.textMuted
							},
							dotAnimatedStyle
						]}
					/>
				) : (
					<View style={{ marginRight: 6 }}>
						<Target width={14} height={14} color={theme.accentBg} />
					</View>
				)}

				<Text
					numberOfLines={1}
					style={{
						color: theme.textPrimary,
						fontSize: 13,
						fontWeight: '600',
						fontVariant: ['tabular-nums'],
						letterSpacing: 0.2
					}}>
					{timerLabel}
				</Text>

				{focusStatus !== 'idle' && (
					<>
						<View
							style={{
								width: 3,
								height: 3,
								borderRadius: 1.5,
								marginHorizontal: 6,
								backgroundColor: theme.textMuted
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
							{formatSpeedLabel(scrollSpeed)}
						</Text>
					</>
				)}
			</Pressable>

			<AnimatedPress
				haptic='medium'
				pressScale={0.88}
				pressTranslateY={0}
				hitSlop={6}
				onPress={onToggleFocus}
				accessibilityRole='button'
				accessibilityLabel={isRunning ? 'Pause focus' : 'Start focus'}
				style={{
					width: 28,
					height: 28,
					borderRadius: 14,
					alignItems: 'center',
					justifyContent: 'center',
					backgroundColor: isRunning ? theme.chipBg : theme.accentBg
				}}>
				{isRunning ? (
					<Pause width={13} height={13} color={theme.textPrimary} />
				) : (
					<Play width={13} height={13} color={theme.accentFg} />
				)}
			</AnimatedPress>
		</View>
	)
}
