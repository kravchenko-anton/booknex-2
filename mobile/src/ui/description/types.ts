import type { TextDefaultProperties } from '@/types/component-types'
import type { ColorProperties } from '@/shared/colors'
import type { fontSettings } from '../title/settings'

export type DescriptionProperties = Omit<
	TextDefaultProperties,
	'numberOfLines'
> &
	ColorProperties & {
		center?: boolean
		children: string | number | null
		/** Lines shown before expand. Default 4. */
		collapsedLines?: number
		size?: number
		weight?: keyof typeof fontSettings
	}
