import { useCallback, useMemo } from 'react'
import {
	ReduceMotion,
	useAnimatedStyle,
	useSharedValue,
	withSpring
} from 'react-native-reanimated'

const PRESS_IN_SPRING = {
	mass: 0.45,
	stiffness: 520,
	damping: 32,
	reduceMotion: ReduceMotion.Never
} as const

const PRESS_OUT_SPRING = {
	mass: 0.65,
	stiffness: 380,
	damping: 20,
	reduceMotion: ReduceMotion.Never
} as const

interface UsePressAnimationOptions {
	scaleTo?: number
	translateYTo?: number
	disabled?: boolean
}

export const usePressAnimation = ({
	scaleTo = 0.965,
	translateYTo = 1,
	disabled = false
}: UsePressAnimationOptions = {}) => {
	const scale = useSharedValue(1)
	const translateY = useSharedValue(0)

	const animatedStyle = useAnimatedStyle(() => ({
		transform: [
			{ scale: scale.value },
			{ translateY: translateY.value }
		] as const
	}))

	const onPressIn = useCallback(() => {
		if (disabled) return
		scale.value = withSpring(scaleTo, PRESS_IN_SPRING)
		translateY.value = withSpring(translateYTo, PRESS_IN_SPRING)
	}, [disabled, scale, scaleTo, translateY, translateYTo])

	const onPressOut = useCallback(() => {
		scale.value = withSpring(1, PRESS_OUT_SPRING)
		translateY.value = withSpring(0, PRESS_OUT_SPRING)
	}, [scale, translateY])

	const pressFunctions = useMemo(
		() => ({ onPressIn, onPressOut }),
		[onPressIn, onPressOut]
	)

	return {
		animatedStyle,
		pressFunctions
	}
}
