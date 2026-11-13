import type { ScrollViewDefaultProperties } from '@/types/component-types'
import type { FC } from 'react'
import { Platform, ScrollView as DefaultScrollView } from 'react-native'

const isIOS = Platform.OS === 'ios'

const ScrollView: FC<ScrollViewDefaultProperties> = ({ ...properties }) => (
	<DefaultScrollView
		renderToHardwareTextureAndroid
		automaticallyAdjustContentInsets={false}
		contentInsetAdjustmentBehavior='never'
		overScrollMode={isIOS ? 'never' : 'auto'}
		showsHorizontalScrollIndicator={false}
		showsVerticalScrollIndicator={false}
		directionalLockEnabled
		alwaysBounceHorizontal={false}
		alwaysBounceVertical={isIOS}
		bounces={isIOS}
		bouncesZoom={false}
		decelerationRate='normal'
		{...properties}>
		{properties.children}
	</DefaultScrollView>
)

export default ScrollView
