import type { PressableDefaultProperties } from '@/types/component-types'
import { AnimatedPress, Icon, Title } from '@/ui'
import type { IconProperties } from '@/ui/icon/types'
import { cn } from '@/utils'
import { Color } from '@/shared/colors'
import React, { type FC } from 'react'

export interface SelectListItemType
	extends PressableDefaultProperties,
		Pick<IconProperties, 'icon'> {
	title: string
	color?: string
}

const SelectItem: FC<SelectListItemType> = ({
	color = Color.gray,
	className,
	title,
	icon,
	haptic = 'light',
	pressScale = 0.98,
	pressTranslateY = 0.5,
	...rest
}) => (
	<AnimatedPress
		haptic={haptic}
		pressScale={pressScale}
		pressTranslateY={pressTranslateY}
		android_ripple={{ color: Color.muted, foreground: true }}
		className={cn('mb-2 flex-row items-center', className)}
		{...rest}>
		<Icon icon={icon} size={'sm'} stroke={color} variant='transparent' />
		<Title size='md' weight='medium' color={color}>
			{title}
		</Title>
	</AnimatedPress>
)

export default SelectItem
