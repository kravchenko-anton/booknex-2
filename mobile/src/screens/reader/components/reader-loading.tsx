import { Loader } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { screenHeight } from '@/utils/dimensions'
import type { FC } from 'react'
import { useEffect, useState } from 'react'
import { ReduceMotion, useAnimatedStyle, withTiming } from 'react-native-reanimated'

export interface ReaderLoadingProperties {
	loading: boolean
	backgroundColor: string
}

export const ReaderLoading: FC<ReaderLoadingProperties> = ({
	loading,
	backgroundColor
}) => {
	const [mounted, setMounted] = useState(loading)

	useEffect(() => {
		if (loading) {
			setMounted(true)
			return
		}
		const timeout = setTimeout(() => setMounted(false), 220)
		return () => clearTimeout(timeout)
	}, [loading])

	const loaderAnimation = useAnimatedStyle(() => ({
		opacity: withTiming(Boolean(loading) ? 1 : 0, {
			duration: 200,
			reduceMotion: ReduceMotion.Never
		})
	}))

	if (!mounted) return null

	return (
		<AnimatedView
			pointerEvents={loading ? 'auto' : 'none'}
			className='absolute z-50 h-full w-full'
			style={[
				loaderAnimation,
				{
					backgroundColor: backgroundColor,
					height: screenHeight
				}
			]}>
			<Loader background={backgroundColor} />
		</AnimatedView>
	)
}
