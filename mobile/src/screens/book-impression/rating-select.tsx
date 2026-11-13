import { AnimatedPress, Title } from '@/ui'
import { haptics } from '@/utils/haptics'
import { Color } from '@/shared/colors'
import type { BaseFieldProperties } from '@/shared/types'
import { Star } from '@/shared/icons/react-native'
import { Controller } from 'react-hook-form'
import { View } from 'react-native'
import Animated, {
	ReduceMotion,
	useAnimatedStyle,
	useSharedValue,
	withSequence,
	withSpring,
	withTiming
} from 'react-native-reanimated'

interface RatingStarProps {
	star: number
	filled: boolean
	onSelect: (star: number) => void
}

const RatingStar = ({ star, filled, onSelect }: RatingStarProps) => {
	const popScale = useSharedValue(1)
	const popStyle = useAnimatedStyle(() => ({
		transform: [{ scale: popScale.value }]
	}))

	const handlePress = () => {
		if (star === 5) {
			haptics.success()
		} else if (star === 4) {
			haptics.medium()
		} else {
			haptics.selection()
		}

		popScale.value = withSequence(
			withTiming(1.22, { duration: 80, reduceMotion: ReduceMotion.Never }),
			withSpring(1, {
				mass: 0.6,
				stiffness: 380,
				damping: 16,
				reduceMotion: ReduceMotion.Never
			})
		)
		onSelect(star)
	}

	return (
		<AnimatedPress
			haptic={false}
			pressScale={0.86}
			pressTranslateY={0.5}
			hitSlop={8}
			onPress={handlePress}>
			<Animated.View style={popStyle}>
				<Star
					width={35}
					height={35}
					stroke={Color.warning}
					fill={filled ? Color.warning : Color.transparent}
				/>
			</Animated.View>
		</AnimatedPress>
	)
}

export const RatingSelect = <T extends Record<string, any>>({
	control,
	name
}: BaseFieldProperties<T>) => (
	<Controller
		control={control}
		name={name}
		render={({
			field: { value = 0 as number, onChange: setRating },
			fieldState: { error }
		}) => (
			<>
				<View className='w-full items-center justify-center pt-4'>
					<View className=' flex-row items-center gap-5'>
						{[1, 2, 3, 4, 5].map(star => (
							<RatingStar
								key={star}
								star={star}
								filled={star <= value}
								onSelect={setRating}
							/>
						))}
					</View>
				</View>

				{error ? (
					<Title color={Color.danger} size={'md'}>
						{error.message ?? 'error!'}
					</Title>
				) : null}
			</>
		)}
	/>
)
