import { useTabBarInset } from '@/navigation/use-tab-bar-inset'
import type { ScrollViewDefaultProperties } from '@/types/component-types'
import ScrollView from '@/ui/scroll-view/scroll-view'
import { cn } from '@/utils'
import type { FC, PropsWithChildren } from 'react'
import { StyleSheet } from 'react-native'
import {
	SafeAreaView,
	type Edge,
	useSafeAreaInsets
} from 'react-native-safe-area-context'

const ScrollLayout: FC<
	PropsWithChildren<
		ScrollViewDefaultProperties & {
			edges?: Edge[]
			/** Keep scroll content above the system tab bar. Default true. */
			padBottomMenu?: boolean
		}
	>
> = ({
	children,
	className,
	edges = ['right', 'top', 'left'],
	padBottomMenu = true,
	contentContainerStyle,
	...properties
}) => {
	const { bottom } = useSafeAreaInsets()
	const tabInset = useTabBarInset()
	const bottomPadding = padBottomMenu ? tabInset || bottom : undefined

	return (
		<SafeAreaView edges={edges} className='flex-1'>
			<ScrollView
				className={cn('flex-1', className)}
				contentContainerStyle={[
					bottomPadding != null ? { paddingBottom: bottomPadding } : null,
					StyleSheet.flatten(contentContainerStyle)
				]}
				{...properties}>
				{children}
			</ScrollView>
		</SafeAreaView>
	)
}

export default ScrollLayout
