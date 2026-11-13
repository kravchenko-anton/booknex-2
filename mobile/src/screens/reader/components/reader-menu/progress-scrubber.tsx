import type { ReaderThemeTokens } from '@/screens/reader/components/reader-menu/theme-contrast'
import { haptics } from '@/utils/haptics'
import { type FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
	runOnJS,
	useAnimatedStyle,
	useSharedValue,
	withTiming
} from 'react-native-reanimated'

interface ProgressScrubberProperties {
	progressPercent: number
	theme: ReaderThemeTokens
	onSeekCommit: (ratio: number) => void
}

const THUMB_SIZE = 20
const TRACK_HEIGHT = 6
const TOOLTIP_WIDTH = 54

export const ProgressScrubber: FC<ProgressScrubberProperties> = ({
	progressPercent,
	theme,
	onSeekCommit
}) => {
	const clampedPropRatio = Math.min(1, Math.max(0, (progressPercent || 0) / 100))
	const [previewPercent, setPreviewPercent] = useState(progressPercent)

	const trackWidthSV = useSharedValue(0)
	const ratioSV = useSharedValue(clampedPropRatio)
	const isScrubbingSV = useSharedValue(0)
	const lastNotchRef = useRef(-1)

	useEffect(() => {
		if (isScrubbingSV.value === 0) {
			ratioSV.value = clampedPropRatio
			setPreviewPercent(progressPercent)
		}
	}, [clampedPropRatio, isScrubbingSV, progressPercent, ratioSV])

	const handleScrubStart = useCallback((ratio: number) => {
		lastNotchRef.current = Math.round(ratio * 20)
		setPreviewPercent(ratio * 100)
		haptics.selection()
	}, [])

	const handleScrubMove = useCallback((ratio: number) => {
		setPreviewPercent(ratio * 100)
		const notch = Math.round(ratio * 20)
		if (notch === lastNotchRef.current) return
		lastNotchRef.current = notch
		if (notch === 0 || notch === 20) {
			haptics.light()
		} else {
			haptics.selection()
		}
	}, [])

	const handleScrubCommit = useCallback(
		(ratio: number) => {
			haptics.light()
			setPreviewPercent(ratio * 100)
			onSeekCommit(ratio)
		},
		[onSeekCommit]
	)

	const gesture = useMemo(() => {
		const pan = Gesture.Pan()
			.minDistance(2)
			.onBegin(e => {
				const width = trackWidthSV.value
				if (width <= 0) return
				const next = Math.min(1, Math.max(0, e.x / width))
				isScrubbingSV.value = 1
				ratioSV.value = next
				runOnJS(handleScrubStart)(next)
			})
			.onUpdate(e => {
				const width = trackWidthSV.value
				if (width <= 0) return
				const next = Math.min(1, Math.max(0, e.x / width))
				ratioSV.value = next
				runOnJS(handleScrubMove)(next)
			})
			.onEnd(e => {
				const width = trackWidthSV.value
				if (width <= 0) return
				const finalRatio = Math.min(1, Math.max(0, e.x / width))
				ratioSV.value = finalRatio
				runOnJS(handleScrubCommit)(finalRatio)
			})
			.onFinalize(() => {
				isScrubbingSV.value = 0
			})

		const tap = Gesture.Tap().onEnd(e => {
			const width = trackWidthSV.value
			if (width <= 0) return
			const next = Math.min(1, Math.max(0, e.x / width))
			ratioSV.value = next
			runOnJS(handleScrubCommit)(next)
		})

		return Gesture.Race(pan, tap)
	}, [
		handleScrubCommit,
		handleScrubMove,
		handleScrubStart,
		isScrubbingSV,
		ratioSV,
		trackWidthSV
	])

	const fillAnimatedStyle = useAnimatedStyle(() => ({
		width: Math.max(0, ratioSV.value * trackWidthSV.value)
	}))

	const thumbPosAnimatedStyle = useAnimatedStyle(() => {
		const width = trackWidthSV.value
		const x = Math.min(
			Math.max(0, width - THUMB_SIZE),
			Math.max(0, ratioSV.value * width - THUMB_SIZE / 2)
		)
		return {
			transform: [{ translateX: x }]
		}
	})

	const thumbScaleAnimatedStyle = useAnimatedStyle(() => ({
		transform: [{ scale: withTiming(isScrubbingSV.value ? 1.18 : 1, { duration: 110 }) }]
	}))

	const tooltipPosAnimatedStyle = useAnimatedStyle(() => {
		const width = trackWidthSV.value
		const x = Math.min(
			Math.max(0, width - TOOLTIP_WIDTH),
			Math.max(0, ratioSV.value * width - TOOLTIP_WIDTH / 2)
		)
		const active = isScrubbingSV.value
		return {
			opacity: withTiming(active ? 1 : 0, { duration: 110 }),
			transform: [{ translateX: x }]
		}
	})

	const tooltipLiftAnimatedStyle = useAnimatedStyle(() => ({
		transform: [
			{ translateY: withTiming(isScrubbingSV.value ? 0 : 6, { duration: 110 }) }
		]
	}))

	return (
		<View style={{ position: 'relative', justifyContent: 'center', height: 34 }}>
			<Animated.View
				pointerEvents='none'
				style={[
					{
						position: 'absolute',
						top: -32,
						left: 0,
						width: TOOLTIP_WIDTH,
						height: 26
					},
					tooltipPosAnimatedStyle
				]}>
				<Animated.View
					style={[
						{
							flex: 1,
							borderRadius: 8,
							alignItems: 'center',
							justifyContent: 'center',
							backgroundColor: theme.tooltipBg,
							shadowColor: '#000',
							shadowOffset: { width: 0, height: 2 },
							shadowOpacity: 0.2,
							shadowRadius: 4,
							elevation: 4
						},
						tooltipLiftAnimatedStyle
					]}>
					<Text
						style={{
							color: theme.tooltipFg,
							fontSize: 11.5,
							fontWeight: '700',
							fontVariant: ['tabular-nums']
						}}>
						{previewPercent.toFixed(1)}%
					</Text>
				</Animated.View>
			</Animated.View>

			<GestureDetector gesture={gesture}>
				<View
					collapsable={false}
					onLayout={e => {
						trackWidthSV.value = e.nativeEvent.layout.width
					}}
					style={{
						height: 34,
						justifyContent: 'center'
					}}>
					<View
						style={{
							height: TRACK_HEIGHT,
							borderRadius: TRACK_HEIGHT / 2,
							backgroundColor: theme.trackBg,
							overflow: 'hidden'
						}}>
						<Animated.View
							style={[
								{
									height: TRACK_HEIGHT,
									borderRadius: TRACK_HEIGHT / 2,
									backgroundColor: theme.accentBg
								},
								fillAnimatedStyle
							]}
						/>
					</View>

					<Animated.View
						style={[
							{
								position: 'absolute',
								left: 0,
								width: THUMB_SIZE,
								height: THUMB_SIZE
							},
							thumbPosAnimatedStyle
						]}>
						<Animated.View
							style={[
								{
									flex: 1,
									borderRadius: THUMB_SIZE / 2,
									backgroundColor: theme.accentBg,
									borderWidth: 2.5,
									borderColor: theme.surfaceBg,
									shadowColor: '#000',
									shadowOffset: { width: 0, height: 2 },
									shadowOpacity: 0.22,
									shadowRadius: 4,
									elevation: 3
								},
								thumbScaleAnimatedStyle
							]}
						/>
					</Animated.View>
				</View>
			</GestureDetector>
		</View>
	)
}
