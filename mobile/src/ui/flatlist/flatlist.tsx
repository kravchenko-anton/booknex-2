import { Color } from '@/shared/colors'
import { FlatList as DefaultFlatlist, Platform, View } from 'react-native'
import Title from '../title/title'
import type { FlatListProperties } from './types'

const isIOS = Platform.OS === 'ios'

const FlatList = <T,>({
	title,
	data = [],
	Ref,
	elementSpacing = 12,
	contentContainerStyle,
	mt = 24,
	className,
	px = 8,
	style,
	...properties
}: FlatListProperties<T>) => {
	if (data?.length === 0 && !properties.ListEmptyComponent) return null
	const horizontal = Boolean(properties.horizontal)
	return (
		<>
			<Title
				className='mb-3'
				color={Color.white}
				size='xl'
				weight='semiBold'
				style={{
					marginTop: mt,
					paddingHorizontal: horizontal ? px : 0
				}}>
				{title}
			</Title>
			<DefaultFlatlist
				renderToHardwareTextureAndroid
				data={data}
				ref={Ref}
				style={title ? style : [{ marginTop: mt }, style]}
				directionalLockEnabled
				overScrollMode='never'
				bounces={isIOS && !horizontal}
				alwaysBounceHorizontal={false}
				alwaysBounceVertical={isIOS && !horizontal}
				maxToRenderPerBatch={10}
				initialNumToRender={10}
				showsHorizontalScrollIndicator={false}
				showsVerticalScrollIndicator={false}
				decelerationRate='normal'
				ItemSeparatorComponent={() => (
					<View
						style={
							horizontal
								? { width: elementSpacing }
								: { height: elementSpacing }
						}
					/>
				)}
				contentContainerStyle={{
					paddingHorizontal: horizontal ? px : 0,
					paddingBottom: 8,
					...(typeof contentContainerStyle === 'object' &&
					contentContainerStyle !== null &&
					!Array.isArray(contentContainerStyle)
						? contentContainerStyle
						: {})
				}}
				{...properties}
			/>
		</>
	)
}

export default FlatList
