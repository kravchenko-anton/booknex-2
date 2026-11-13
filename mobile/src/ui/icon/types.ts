import type { PressableDefaultProperties } from '@/types/component-types'
import type { ClampPaletteType } from '@/shared/colors'
import type { SizeProperties } from '@/shared/types'
import type { FC } from 'react'
import type { SvgProps } from 'react-native-svg'

export interface IconProperties
	extends PressableDefaultProperties,
		SizeProperties {
	icon: FC<SvgProps>
	fatness?: number
	fill?: boolean
	stroke?: string
	isLoading?: boolean
	noPadding?: boolean
	variant?: ClampPaletteType | 'white-outlined' | 'transparent'
	onPress?: () => void
}
