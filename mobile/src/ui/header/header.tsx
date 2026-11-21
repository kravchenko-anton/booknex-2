import { useTypedNavigation } from '@/hooks'
import type { PressableDefaultProperties, TextDefaultProperties, ViewDefaultProperties } from '@/types/component-types'
import AnimatedPress from '@/ui/animated-press/animated-press'
import BaseButton from '@/ui/button/button'
import type { ButtonProperties } from '@/ui/button/types'
import type { IconProperties } from '@/ui/icon/types'
import { cn } from '@/utils'
import { Color } from '@/shared/colors'
import { appName } from '@/shared/utils'
import { ArrowLeft } from '@/shared/icons/react-native'
import type { FC, PropsWithChildren } from 'react'
import { Image, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Title } from '../../ui'

export const Head: FC<PropsWithChildren<ViewDefaultProperties>> = ({
	children,
	className,
	style,
	...properties
}) => {
	const { top } = useSafeAreaInsets()
	return (
		<View
			className={cn(
				'bg-background border-bordered z-50 w-full flex-row items-center justify-between border-b-[1px]',
				className
			)}
			style={[{ paddingTop: top }, style]}
			{...properties}>
			{children}
		</View>
	)
}

export const BackButton: FC<PressableDefaultProperties> = ({
	className,
	haptic = 'light',
	pressScale = 0.9,
	pressTranslateY = 1,
	...properties
}) => {
	const { goBack } = useTypedNavigation()
	return (
		<AnimatedPress
			haptic={haptic}
			pressScale={pressScale}
			pressTranslateY={pressTranslateY}
			hitSlop={6}
			className={cn('py-2', className)}
			onPress={goBack}
			{...properties}>
			<ArrowLeft width={26} height={26} color={Color.white} />
		</AnimatedPress>
	)
}
export const BackWithTitle: FC<{ title: string }> = ({ title }) => (
	<View className='flex-row items-center'>
		<BackButton className='px-3' />
		<Title className='py-2' size={'xl'} weight='bold' color={Color.white}>
			{title}
		</Title>
	</View>
)
export const Logo: FC<Omit<TextDefaultProperties, 'onPress'>> = ({
	className,
	...properties
}) => (
	<View className={cn('flex-row items-center py-2', className)}>
		<Image
			source={require('../../../assets/logo-mark.png')}
			style={{ width: 32, height: 32 }}
		/>
		<Title
			size={'xxl'}
			weight='bold'
			className='ml-2'
			color={Color.white}
			{...properties}>
			{appName}
		</Title>
	</View>
)
export const Button: FC<
	Pick<ButtonProperties, 'variant' | 'children' | 'onPress'>
> = ({ onPress, variant = 'foreground', children }) => (
	<BaseButton
		size='sm'
		variant={variant}
		className='my-2 mr-2 py-1.5'
		onPress={onPress}>
		{children}
	</BaseButton>
)
export const Icon: FC<
	Omit<IconProperties, 'variant' | 'noPadding' | 'size'>
> = ({
	icon: Icon,
	className,
	haptic = 'light',
	pressScale = 0.9,
	pressTranslateY = 1,
	...properties
}) => (
	<AnimatedPress
		haptic={haptic}
		pressScale={pressScale}
		pressTranslateY={pressTranslateY}
		hitSlop={6}
		className={cn('py-2 ', className)}
		{...properties}>
		<Icon width={26} height={26} color={Color.white} />
	</AnimatedPress>
)

export default { Head, Logo, BackWithTitle, Icon }
