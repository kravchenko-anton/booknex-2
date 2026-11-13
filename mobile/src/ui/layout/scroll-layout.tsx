import type { ScrollViewDefaultProperties } from '@/types/component-types'
import { ScrollView } from '@/ui'
import { cn } from '@/utils'
import type { FC, PropsWithChildren } from 'react'
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'

const ScrollLayout: FC<
	PropsWithChildren<ScrollViewDefaultProperties & { edges?: Edge[] }>
> = ({ children, className, edges = ['right', 'top', 'left'], ...properties }) => (
	<SafeAreaView edges={edges} className='flex-1'>
		<ScrollView className={cn('flex-1', className)} {...properties}>
			{children}
		</ScrollView>
	</SafeAreaView>
)

export default ScrollLayout
