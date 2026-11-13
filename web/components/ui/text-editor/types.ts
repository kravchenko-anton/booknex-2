import type { ClampPaletteType } from '@/shared/colors'
import type { BaseFieldProperties } from '@/shared/types'
import type { FieldValues } from 'react-hook-form'
import type { DefaultTextAreaProperties } from '../base-components-types'

export interface FormTextEditorProperties<T extends FieldValues>
	extends TextAreaProperties,
		BaseFieldProperties<T> {}

export interface TextAreaProperties extends DefaultTextAreaProperties {
	variant?: ClampPaletteType
}
