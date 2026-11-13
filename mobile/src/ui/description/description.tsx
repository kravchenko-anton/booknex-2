import { Color } from '@/shared/colors'
import { useEffect, useState } from 'react'
import {
	Text,
	View,
	type NativeSyntheticEvent,
	type TextLayoutEventData
} from 'react-native'
import { fontSettings } from '../title/settings'
import type { DescriptionProperties } from './types'

export const Description = ({
	children,
	color = Color.gray,
	weight = 'regular',
	size = 20,
	collapsedLines = 4,
	center = false,
	style,
	className,
	...properties
}: DescriptionProperties) => {
	const [expanded, setExpanded] = useState(false)
	const [canExpand, setCanExpand] = useState(false)

	const text = children == null ? '' : children.toString()

	useEffect(() => {
		setExpanded(false)
		setCanExpand(false)
	}, [text])

	if (!text) return null

	const textStyle = {
		fontFamily: fontSettings[weight],
		fontSize: size,
		color,
		textAlign: center ? ('center' as const) : ('left' as const)
	}

	const onTextLayout = (
		event: NativeSyntheticEvent<TextLayoutEventData>
	) => {
		if (expanded) return
		if (event.nativeEvent.lines.length >= collapsedLines) {
			setCanExpand(true)
		}
	}

	return (
		<View style={style} className={className}>
			<Text
				style={textStyle}
				numberOfLines={expanded ? undefined : collapsedLines}
				ellipsizeMode='tail'
				onTextLayout={onTextLayout}
				{...properties}>
				{text}
			</Text>
			{canExpand ? (
				<Text
					style={{
						...textStyle,
						color: Color.primary,
						marginTop: 6
					}}
					accessibilityRole='button'
					onPress={() => setExpanded(value => !value)}>
					{expanded ? 'Show less' : 'Show more'}
				</Text>
			) : null}
		</View>
	)
}

export default Description
