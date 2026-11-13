import { Color } from '@/shared/colors'
import { useState } from 'react'
import { Text, View } from 'react-native'
import { fontSettings } from '../title/settings'
import type { DescriptionProperties } from './types'

export const Description = ({
	children,
	color = Color.gray,
	weight = 'regular',
	size = 20,
	defaultSentences = 3,
	center = false,
	style,
	className,
	...properties
}: DescriptionProperties) => {
	const [expanded, setExpanded] = useState(false)
	if (!children && children !== 0) return null
	const textStyle = {
		fontFamily: fontSettings[weight],
		fontSize: size,
		color,
		textAlign: center ? 'center' : ('left' as 'center' | 'left')
	}

	const originalText = children.toString()
	const sentences = originalText.split(/(?<=[!.?])\s+/)
	const text = expanded
		? originalText
		: sentences.slice(0, defaultSentences).join(' ')
	return (
		<View style={style} className={className}>
			<Text style={textStyle} {...properties}>
				{text}
			</Text>
			{!expanded && sentences.length > defaultSentences && (
				<Text
					style={{
						fontFamily: fontSettings[weight],
						fontSize: size,
						color: Color.primary,
						textAlign: center ? 'center' : 'left',
						textDecorationLine: 'underline',
						marginTop: 4
					}}
					onPress={() => setExpanded(true)}>
					more
				</Text>
			)}
		</View>
	)
}

export default Description
