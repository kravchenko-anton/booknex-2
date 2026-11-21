import { Color } from '@/shared/colors'
import * as SplashScreen from 'expo-splash-screen'
import { type FC, useCallback, useEffect, useRef } from 'react'
import { Image, StyleSheet, View } from 'react-native'
import Animated, {
	Easing,
	runOnJS,
	useAnimatedStyle,
	useSharedValue,
	withTiming
} from 'react-native-reanimated'

const SPLASH_IMAGE_WIDTH = 200

interface AnimatedSplashProperties {
	play: boolean
	onFinish: () => void
}

export const AnimatedSplash: FC<AnimatedSplashProperties> = ({
	play,
	onFinish
}) => {
	const progress = useSharedValue(0)
	const started = useRef(false)
	const onFinishRef = useRef(onFinish)
	onFinishRef.current = onFinish
	const finish = useCallback(() => {
		onFinishRef.current()
	}, [])

	useEffect(() => {
		if (!play || started.current) return
		started.current = true
		const frame = requestAnimationFrame(() => {
			void SplashScreen.hideAsync()
				.catch(async error => {
					const { reportError } = await import('@/utils/error-tracking')
					reportError(error, {
						scope: 'navigation:splash',
						action: 'Hide splash screen',
						level: 'warning'
					})
				})
				.finally(() => {
					progress.value = withTiming(
						1,
						{
							duration: 400,
							easing: Easing.out(Easing.cubic)
						},
						finished => {
							if (finished) runOnJS(finish)()
						}
					)
				})
		})
		return () => cancelAnimationFrame(frame)
	}, [finish, play, progress])

	const bookStyle = useAnimatedStyle(() => ({
		opacity: 1 - progress.value,
		transform: [{ translateY: progress.value * 72 }]
	}))

	return (
		<View pointerEvents='auto' style={styles.cover}>
			<Animated.View style={bookStyle}>
				<Image
					source={require('../../assets/splash-icon.png')}
					style={styles.book}
					resizeMode='contain'
				/>
			</Animated.View>
		</View>
	)
}

const styles = StyleSheet.create({
	cover: {
		...StyleSheet.absoluteFillObject,
		zIndex: 50,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: Color.background
	},
	book: {
		width: SPLASH_IMAGE_WIDTH,
		height: SPLASH_IMAGE_WIDTH
	}
})
