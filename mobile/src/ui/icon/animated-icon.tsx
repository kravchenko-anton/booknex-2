import AnimatedPress from '@/ui/animated-press/animated-press'
import { cn } from '@/utils'
import { InnerColor } from '@/shared/colors'
import type { FC } from 'react'
import { settings } from './settings'

import { ActivityIndicator } from 'react-native'
import type { IconProperties } from './types'

const AnimatedIcon: FC<IconProperties> = ({
	icon: Icon,
	variant = 'foreground',
	size = 'sm',
	fatness = 2,
	className = '',
	fill = false,
	isLoading = false,
	noPadding = false,
	onPress,
	haptic = 'light',
	pressScale = 0.9,
	pressTranslateY = 1,
	...properties
}) => (
	<AnimatedPress
		haptic={haptic}
		pressScale={pressScale}
		pressTranslateY={pressTranslateY}
		className={cn(
			'items-center justify-center rounded-lg',
			properties.disabled && 'opacity-50',
			noPadding ? 'p-0' : settings.padding[size],
			settings.colors[variant],
			className
		)}
		onPress={onPress}
		{...properties}>
		{isLoading ? (
			<ActivityIndicator
				color={InnerColor[variant]}
				size={settings.size[size]}
			/>
		) : (
			<Icon
				width={settings.size[size]}
				height={settings.size[size]}
				strokeWidth={fatness}
				fill={fill ? InnerColor[variant] : 'none'}
				stroke={InnerColor[variant]}
			/>
		)}
	</AnimatedPress>
)
export default AnimatedIcon
