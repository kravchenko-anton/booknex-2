import { Color } from '@/shared/colors'
import { Star } from '@/shared/icons/react-native'
import { fontSettings } from '@/ui/title/settings'
import { type FC, useEffect, useMemo } from 'react'
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import Animated, {
	Easing,
	type SharedValue,
	ReduceMotion,
	interpolate,
	useAnimatedStyle,
	useSharedValue,
	withDelay,
	withSequence,
	withSpring,
	withTiming
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface FireworksCelebrationProperties {
	visible: boolean
	triggerKey: number | string
	title?: string
	subtitle?: string
	showBanner?: boolean
	onFinish?: () => void
}

interface BurstBlueprint {
	id: string
	delayMs: number
	xRatio: number
	yRatio: number
	radius: number
	palette: string[]
	count: number
}

interface SparkConfig {
	angle: number
	distance: number
	gravity: number
	length: number
	thickness: number
	color: string
	phaseOffset: number
}

const BURSTS: BurstBlueprint[] = [
	{
		id: 'left',
		delayMs: 0,
		xRatio: 0.26,
		yRatio: 0.24,
		radius: 108,
		palette: [Color.success, '#86EFAC', Color.white],
		count: 18
	},
	{
		id: 'right',
		delayMs: 170,
		xRatio: 0.74,
		yRatio: 0.2,
		radius: 118,
		palette: ['#FFD166', Color.warning, '#FFF3B0'],
		count: 18
	},
	{
		id: 'center',
		delayMs: 340,
		xRatio: 0.5,
		yRatio: 0.3,
		radius: 132,
		palette: [Color.success, '#FFD166', '#60A5FA', Color.white],
		count: 22
	},
	{
		id: 'low-left',
		delayMs: 530,
		xRatio: 0.34,
		yRatio: 0.39,
		radius: 102,
		palette: ['#F472B6', '#FFD166', Color.white],
		count: 16
	},
	{
		id: 'low-right',
		delayMs: 690,
		xRatio: 0.68,
		yRatio: 0.35,
		radius: 110,
		palette: ['#60A5FA', Color.success, '#86EFAC'],
		count: 16
	}
]

const BURST_DURATION_MS = 1400
const TOTAL_CELEBRATION_MS = 3200

const createSparks = (blueprint: BurstBlueprint, seedIndex: number): SparkConfig[] => {
	const sparks: SparkConfig[] = []
	for (let i = 0; i < blueprint.count; i++) {
		const isInner = i % 3 === 2
		const jitter = (((i * 37 + seedIndex * 13) % 11) - 5) * 0.035
		const angle = (Math.PI * 2 * i) / blueprint.count + jitter
		const distanceFactor = isInner
			? 0.48 + ((i * 7) % 5) * 0.06
			: 0.82 + ((i * 5) % 4) * 0.09
		sparks.push({
			angle,
			distance: blueprint.radius * distanceFactor,
			gravity: isInner ? 28 : 44 + ((i * 11) % 16),
			length: isInner ? 5 : 10 + ((i * 3) % 5),
			thickness: isInner ? 4 : 3.5,
			color: blueprint.palette[(i + seedIndex) % blueprint.palette.length],
			phaseOffset: (i % 4) * 0.03
		})
	}
	return sparks
}

const SparkParticle: FC<{
	spark: SparkConfig
	progress: SharedValue<number>
}> = ({ spark, progress }) => {
	const cosAngle = Math.cos(spark.angle)
	const sinAngle = Math.sin(spark.angle)
	const rotationRad = spark.angle

	const animatedStyle = useAnimatedStyle(() => {
		const raw = progress.value
		const t = Math.max(0, Math.min(1, raw - spark.phaseOffset))
		const spread = 1 - Math.pow(1 - t, 2.4)
		const tx = cosAngle * spark.distance * spread
		const ty = sinAngle * spark.distance * spread + spark.gravity * t * t
		const opacity = interpolate(
			raw,
			[0, 0.06, 0.55, 0.85, 1],
			[0, 1, 0.95, 0.35, 0]
		)
		const scale = interpolate(raw, [0, 0.14, 0.7, 1], [0.35, 1.15, 0.85, 0.2])

		return {
			opacity,
			transform: [
				{ translateX: tx },
				{ translateY: ty },
				{ rotate: `${rotationRad}rad` },
				{ scale }
			] as const
		}
	})

	return (
		<Animated.View
			style={[
				animatedStyle,
				{
					position: 'absolute',
					width: spark.length,
					height: spark.thickness,
					borderRadius: spark.thickness,
					backgroundColor: spark.color,
					shadowColor: spark.color,
					shadowOffset: { width: 0, height: 0 },
					shadowOpacity: 0.9,
					shadowRadius: 6
				}
			]}
		/>
	)
}

const FireworkBurst: FC<{
	blueprint: BurstBlueprint
	seedIndex: number
	width: number
	height: number
	triggerKey: number | string
}> = ({ blueprint, seedIndex, width, height, triggerKey }) => {
	const progress = useSharedValue(0)
	const sparks = useMemo(
		() => createSparks(blueprint, seedIndex),
		[blueprint, seedIndex]
	)
	const coreColor = blueprint.palette[0]

	useEffect(() => {
		progress.value = 0
		progress.value = withDelay(
			blueprint.delayMs,
			withTiming(1, {
				duration: BURST_DURATION_MS,
				easing: Easing.linear,
				reduceMotion: ReduceMotion.Never
			})
		)
	}, [blueprint.delayMs, progress, triggerKey])

	const haloStyle = useAnimatedStyle(() => {
		const p = progress.value
		return {
			opacity: interpolate(p, [0, 0.08, 0.45, 0.75, 1], [0, 0.85, 0.3, 0, 0]),
			transform: [{ scale: interpolate(p, [0, 0.65, 1], [0.2, 2.2, 2.5]) }]
		}
	})

	const flashStyle = useAnimatedStyle(() => {
		const p = progress.value
		return {
			opacity: interpolate(p, [0, 0.06, 0.25, 1], [0, 1, 0, 0]),
			transform: [{ scale: interpolate(p, [0, 0.08, 0.3], [0.2, 1.8, 0.1]) }]
		}
	})

	return (
		<View
			pointerEvents='none'
			style={{
				position: 'absolute',
				left: width * blueprint.xRatio,
				top: height * blueprint.yRatio,
				alignItems: 'center',
				justifyContent: 'center'
			}}>
			<Animated.View
				style={[
					haloStyle,
					{
						position: 'absolute',
						width: 44,
						height: 44,
						borderRadius: 22,
						borderWidth: 1.5,
						borderColor: coreColor
					}
				]}
			/>
			<Animated.View
				style={[
					flashStyle,
					{
						position: 'absolute',
						width: 14,
						height: 14,
						borderRadius: 7,
						backgroundColor: Color.white
					}
				]}
			/>
			{sparks.map((spark, index) => (
				<SparkParticle
					key={`${blueprint.id}-${index}`}
					spark={spark}
					progress={progress}
				/>
			))}
		</View>
	)
}

export const FireworksCelebration: FC<FireworksCelebrationProperties> = ({
	visible,
	triggerKey,
	title = 'Daily goal completed!',
	subtitle,
	showBanner = true,
	onFinish
}) => {
	const { width, height } = useWindowDimensions()
	const insets = useSafeAreaInsets()
	const bannerOpacity = useSharedValue(0)
	const bannerTranslateY = useSharedValue(-24)
	const bannerScale = useSharedValue(0.88)

	useEffect(() => {
		if (!visible) return

		if (showBanner) {
			bannerOpacity.value = withSequence(
				withTiming(1, { duration: 220, reduceMotion: ReduceMotion.Never }),
				withDelay(
					2350,
					withTiming(0, { duration: 420, reduceMotion: ReduceMotion.Never })
				)
			)
			bannerTranslateY.value = withSequence(
				withSpring(0, {
					mass: 0.7,
					stiffness: 260,
					damping: 18,
					reduceMotion: ReduceMotion.Never
				}),
				withDelay(
					2350,
					withTiming(-16, { duration: 420, reduceMotion: ReduceMotion.Never })
				)
			)
			bannerScale.value = withSequence(
				withSpring(1, {
					mass: 0.7,
					stiffness: 260,
					damping: 16,
					reduceMotion: ReduceMotion.Never
				}),
				withDelay(
					2350,
					withTiming(0.95, { duration: 420, reduceMotion: ReduceMotion.Never })
				)
			)
		}

		if (!onFinish) return
		const timer = setTimeout(() => {
			onFinish()
		}, TOTAL_CELEBRATION_MS)
		return () => clearTimeout(timer)
	}, [
		bannerOpacity,
		bannerScale,
		bannerTranslateY,
		onFinish,
		showBanner,
		triggerKey,
		visible
	])

	const bannerStyle = useAnimatedStyle(() => ({
		opacity: bannerOpacity.value,
		transform: [
			{ translateY: bannerTranslateY.value },
			{ scale: bannerScale.value }
		] as const
	}))

	if (!visible) return null

	return (
		<View pointerEvents='none' style={styles.overlay}>
			{BURSTS.map((burst, index) => (
				<FireworkBurst
					key={`${burst.id}-${triggerKey}`}
					blueprint={burst}
					seedIndex={index}
					width={width}
					height={height}
					triggerKey={triggerKey}
				/>
			))}

			{showBanner ? (
				<Animated.View
					style={[
						bannerStyle,
						styles.bannerContainer,
						{ top: insets.top + 14 }
					]}>
					<View style={styles.bannerCard}>
						<View style={styles.badge}>
							<Star width={18} height={18} stroke='#FFD166' fill='#FFD166' />
						</View>
						<View style={styles.bannerTextWrap}>
							<Text style={styles.bannerTitle}>{title}</Text>
							{subtitle ? (
								<Text style={styles.bannerSubtitle}>{subtitle}</Text>
							) : null}
						</View>
					</View>
				</Animated.View>
			) : null}
		</View>
	)
}

const styles = StyleSheet.create({
	overlay: {
		position: 'absolute',
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		zIndex: 999,
		elevation: 999
	},
	bannerContainer: {
		position: 'absolute',
		left: 20,
		right: 20,
		alignItems: 'center'
	},
	bannerCard: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		backgroundColor: Color.foreground,
		borderColor: Color.success,
		borderWidth: 1.5,
		borderRadius: 18,
		paddingHorizontal: 16,
		paddingVertical: 12,
		shadowColor: Color.success,
		shadowOffset: { width: 0, height: 6 },
		shadowOpacity: 0.35,
		shadowRadius: 14,
		elevation: 10
	},
	badge: {
		width: 34,
		height: 34,
		borderRadius: 17,
		backgroundColor: 'rgba(76, 175, 80, 0.16)',
		borderWidth: 1,
		borderColor: 'rgba(76, 175, 80, 0.4)',
		alignItems: 'center',
		justifyContent: 'center'
	},
	bannerTextWrap: {
		flexShrink: 1
	},
	bannerTitle: {
		color: Color.white,
		fontFamily: fontSettings.bold,
		fontSize: 15,
		lineHeight: 20
	},
	bannerSubtitle: {
		color: Color.gray,
		fontFamily: fontSettings.regular,
		fontSize: 12,
		lineHeight: 16,
		marginTop: 1
	}
})
