import type { PressableDefaultProperties } from '@/types/component-types'
import { AnimatedPress, Title } from '@/ui'
import { cn } from '@/utils'
import { Color } from '@/shared/colors'
import { ChevronRight } from '@/shared/icons/react-native'
import { Switch, View } from 'react-native'

export interface ListItemType
	extends Omit<PressableDefaultProperties, 'pointerEvents' | 'style'> {
	title: string
	description?: string
	bordered?: boolean
}

export const Item = ({
	title,
	description,
	className = '',
	haptic = 'light',
	pressScale = 0.98,
	pressTranslateY = 1,
	onPress,
	...properties
}: ListItemType) => (
	<AnimatedPress
		key={title}
		haptic={haptic}
		pressScale={pressScale}
		pressTranslateY={pressTranslateY}
		className={cn(
			'bg-muted border-bordered mx-2 my-1.5 flex-row items-center justify-between rounded-md border-[2px] px-2 py-2.5',
			className
		)}
		onPress={onPress}
		{...properties}>
		<View className='flex-row items-center justify-center'>
			<View>
				<Title size='md' weight='semiBold' color={Color.white}>
					{title}
				</Title>
				{description ? (
					<Title size='sm' numberOfLines={2} weight='light' color={Color.gray}>
						{description}
					</Title>
				) : null}
			</View>
		</View>
		<ChevronRight width={25} height={25} color='#F0E8E6' />
	</AnimatedPress>
)

interface ToggleItemProps {
	title: string
	description?: string
	value: boolean
	onValueChange: (value: boolean) => void
	className?: string
}

export const ToggleItem = ({
	title,
	description,
	value,
	onValueChange,
	className = ''
}: ToggleItemProps) => (
	<View
		className={cn(
			'bg-muted border-bordered mx-2 my-1.5 flex-row items-center justify-between rounded-md border-[2px] px-2 py-2.5',
			className
		)}>
		<View className='mr-3 flex-1'>
			<Title size='md' weight='semiBold' color={Color.white}>
				{title}
			</Title>
			{description ? (
				<Title size='sm' numberOfLines={2} weight='light' color={Color.gray}>
					{description}
				</Title>
			) : null}
		</View>
		<Switch
			value={value}
			onValueChange={onValueChange}
			trackColor={{ false: Color.bordered, true: Color.primary }}
			thumbColor={Color.white}
			ios_backgroundColor={Color.bordered}
		/>
	</View>
)
