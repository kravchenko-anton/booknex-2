import type { PressableDefaultProperties } from '@/types/component-types'
import { AnimatedPressable } from '@/ui/animated-components'
import { usePressAnimation } from '@/ui/animated-press/press-animation'
import { haptics } from '@/utils/haptics'
import { memo, useCallback, type FC, type PropsWithChildren } from 'react'
import type { GestureResponderEvent } from 'react-native'

const AnimatedPress: FC<PropsWithChildren<PressableDefaultProperties>> = ({
	children,
	style,
	className = '',
	disabled = false,
	haptic = 'light',
	pressScale = 0.965,
	pressTranslateY = 1,
	onPress,
	onLongPress,
	onPressIn,
	onPressOut,
	...properties
}) => {
	const { pressFunctions, animatedStyle } = usePressAnimation({
		scaleTo: pressScale,
		translateYTo: pressTranslateY,
		disabled: !!disabled
	})

	const handlePressIn = useCallback(
		(event: GestureResponderEvent) => {
			pressFunctions.onPressIn()
			onPressIn?.(event)
		},
		[onPressIn, pressFunctions]
	)

	const handlePressOut = useCallback(
		(event: GestureResponderEvent) => {
			pressFunctions.onPressOut()
			onPressOut?.(event)
		},
		[onPressOut, pressFunctions]
	)

	const handlePress = useCallback(
		(event: GestureResponderEvent) => {
			if (disabled) return
			if (haptic !== false && onPress) {
				haptics.trigger(haptic)
			}
			onPress?.(event)
		},
		[disabled, haptic, onPress]
	)

	const handleLongPress = useCallback(
		(event: GestureResponderEvent) => {
			if (disabled) return
			if (haptic !== false && onLongPress) {
				haptics.trigger(haptic === 'light' ? 'medium' : haptic)
			}
			onLongPress?.(event)
		},
		[disabled, haptic, onLongPress]
	)

	return (
		<AnimatedPressable
			{...properties}
			disabled={disabled}
			onPressIn={handlePressIn}
			onPressOut={handlePressOut}
			onPress={onPress ? handlePress : undefined}
			onLongPress={onLongPress ? handleLongPress : undefined}
			className={className}
			style={[style, animatedStyle]}>
			{children}
		</AnimatedPressable>
	)
}

export default memo(AnimatedPress)
