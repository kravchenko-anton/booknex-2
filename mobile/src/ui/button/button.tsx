import AnimatedPress from '@/ui/animated-press/animated-press'
import { cn } from '@/utils'
import { InnerColor } from '@/shared/colors'
import { ActivityIndicator } from 'react-native'
import Title from '../title/title'
import { settings } from './settings'
import type { ButtonProperties } from './types'
//TODO сделать вместе с иконкой компонент кнопки и сделать чтобы можно было справа разместить, так-же сделать в genre отображение иконки исходя из url
const Button = ({
	size = 'lg',
	variant = 'foreground',
	disabled = false,
	isLoading = false,
	icon: Icon,
	haptic,
	className = '',
	children = '',
	...properties
}: ButtonProperties) => {
	const defaultHaptic =
		variant === 'primary' || variant === 'danger' || variant === 'warning'
			? 'medium'
			: 'light'

	return (
		<AnimatedPress
			haptic={haptic ?? defaultHaptic}
			pressScale={0.965}
			pressTranslateY={1.5}
			disabled={disabled || isLoading}
			className={cn(
				'flex-row items-center justify-center gap-2 rounded-lg',
				settings.padding[size],

				settings.colors[variant],
				(disabled || isLoading) && 'opacity-70',
				className
			)}
			{...properties}>
		{isLoading ? (
			<ActivityIndicator
				className='mr-2 mt-0.5'
				color={InnerColor[variant]}
				style={{
					width: settings.iconSize[size],
					height: settings.iconSize[size]
				}}
			/>
		) : null}

		{!!Icon && !isLoading && (
			<Icon
				color={InnerColor[variant]}
				width={settings.iconSize[size]}
				height={settings.iconSize[size]}
			/>
		)}

		<Title
			weight='semiBold'
			color={InnerColor[variant]}
			size={settings.titleSize[size]}>
			{children}
		</Title>
	</AnimatedPress>
	)
}

export default Button
