import type { SizeProperties } from '@/shared/types'
import type { PressableDefaultProperties } from '../../types/component-types'

export interface BookCardProperties
	extends PressableDefaultProperties,
		SizeProperties {
	title?: string
	author?: string
	image: {
		uri: string
	}
}
