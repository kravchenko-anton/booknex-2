import type { ViewDefaultProperties } from '@/types/component-types'
import { Title } from '@/ui/index'
import { cn } from '@/utils'
import { Color } from '@/shared/colors'
import { NothingFound } from '@/shared/illustrations/react-native'
import type { FC, PropsWithChildren } from 'react'
import { View } from 'react-native'

interface NothingFountProperties extends ViewDefaultProperties {
	text?: string
}

const NothingFount: FC<PropsWithChildren<NothingFountProperties>> = ({
	children,
	className,
	text = `It's quiet, too quiet`,
	...properties
}) => (
	<View
		className={cn('mt-4 flex-1 items-center justify-start', className)}
		{...properties}>
		<NothingFound width={200} height={180} />
		<Title
			center
			weight='medium'
			numberOfLines={4}
			color={Color.gray}
			size={'md'}>
			{text}
		</Title>
		{children}
	</View>
)

export default NothingFount
