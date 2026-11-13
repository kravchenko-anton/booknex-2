import type { HapticKind } from '@/utils/haptics'
import type {
	FlatListProps,
	ImageProps,
	PressableProps,
	ScrollViewProps,
	TextProps,
	ViewProps
} from 'react-native'

export type ViewDefaultProperties = Pick<
	ViewProps,
	'onLayout' | 'pointerEvents' | 'style' | 'className'
>

export type FlatListDefaultProperties<T> = Pick<
	FlatListProps<T>,
	| 'horizontal'
	| 'onScrollToIndexFailed'
	| 'onScroll'
	| 'onLayout'
	| 'columnWrapperStyle'
	| 'onScrollBeginDrag'
	| 'onScrollEndDrag'
	| 'onEndReachedThreshold'
	| 'onEndReached'
	| 'ListEmptyComponent'
	| 'ListFooterComponent'
	| 'style'
	| 'className'
	| 'keyExtractor'
	| 'data'
	| 'snapToInterval'
	| 'snapToAlignment'
	| 'scrollEnabled'
	| 'numColumns'
	| 'contentContainerStyle'
	| 'renderItem'
>
export type PressableDefaultProperties = Pick<
	PressableProps,
	| 'onLayout'
	| 'pointerEvents'
	| 'onPress'
	| 'onPressIn'
	| 'onPressOut'
	| 'hitSlop'
	| 'android_ripple'
	| 'accessibilityRole'
	| 'accessibilityLabel'
	| 'style'
	| 'className'
	| 'disabled'
	| 'onBlur'
	| 'onFocus'
	| 'onLongPress'
> & {
	haptic?: HapticKind | false
	pressScale?: number
	pressTranslateY?: number
}

export type TextDefaultProperties = Pick<
	TextProps,
	| 'style'
	| 'onPress'
	| 'className'
	| 'onTextLayout'
	| 'onLayout'
	| 'disabled'
	| 'onLongPress'
	| 'numberOfLines'
>

export type ImageDefaultProperties = Pick<
	ImageProps,
	| 'blurRadius'
	| 'onLoad'
	| 'resizeMode'
	| 'resizeMethod'
	| 'progressiveRenderingEnabled'
	| 'onProgress'
	| 'style'
	| 'className'
	| 'fadeDuration'
	| 'defaultSource'
	| 'onError'
>
export type ScrollViewDefaultProperties = Pick<
	ScrollViewProps,
	| 'scrollEnabled'
	| 'refreshControl'
	| 'onResponderEnd'
	| 'onTouchEnd'
	| 'style'
	| 'className'
	| 'children'
	| 'keyboardShouldPersistTaps'
	| 'automaticallyAdjustKeyboardInsets'
	| 'snapToInterval'
	| 'keyboardDismissMode'
	| 'onScroll'
	| 'contentContainerStyle'
	| 'horizontal'
	| 'pointerEvents'
	| 'onLayout'
>
