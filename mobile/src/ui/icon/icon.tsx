import AnimatedPress from '@/ui/animated-press/animated-press'
import { cn } from '@/utils'
import { InnerColor } from '@/shared/colors'
import type { FC } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { settings } from './settings'
import type { IconProperties } from './types'

const Icon: FC<IconProperties> = ({
	icon: IconSvg,
	variant = 'foreground',
	size = 'sm',
	fatness = 2,
	stroke = InnerColor[variant],
	className = '',
	fill = false,
	noPadding = false,
	haptic = 'light',
	pressScale = 0.9,
	pressTranslateY = 1,
	onPress,
	onLongPress,
	style,
	...properties
}) => {
	const containerClassName = cn(
		'items-center justify-center rounded-lg',
		properties.disabled && 'opacity-50',
		noPadding ? 'p-0' : settings.padding[size],
		settings.colors[variant],
		className
	)

	const svgElement = (
		<IconSvg
			width={settings.size[size]}
			height={settings.size[size]}
			strokeWidth={fatness}
			fill={fill ? InnerColor[variant] : 'none'}
			stroke={stroke}
		/>
	)

	if (!onPress && !onLongPress) {
		return (
			<View
				pointerEvents='none'
				className={containerClassName}
				style={style as StyleProp<ViewStyle>}>
				{svgElement}
			</View>
		)
	}

	return (
		<AnimatedPress
			haptic={haptic}
			pressScale={pressScale}
			pressTranslateY={pressTranslateY}
			onPress={onPress}
			onLongPress={onLongPress}
			className={containerClassName}
			style={style}
			{...properties}>
			{svgElement}
		</AnimatedPress>
	)
}

export default Icon
