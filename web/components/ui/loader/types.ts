import type { LineColorType } from '@/shared/colors'
import type { SVGProps } from 'react'

export interface LoaderProperties extends SVGProps<SVGSVGElement> {
	color?: LineColorType
	width?: number
	height?: number
}
