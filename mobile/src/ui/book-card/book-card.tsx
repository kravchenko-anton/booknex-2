import type { Style } from '@/types/global'
import Image from '@/ui/image/image'
import Title from '@/ui/title/title'
import AnimatedPress from '@/ui/animated-press/animated-press'
import { settings } from '@/ui/book-card/settings'
import type { BookCardProperties } from '@/ui/book-card/types'
import { Color } from '@/shared/colors'
import type { FC } from 'react'

const BookCard: FC<BookCardProperties> = ({
	image,
	size = 'md',
	style,
	haptic = 'light',
	pressScale = 0.97,
	pressTranslateY = 1,
	...properties
}) => (
	<AnimatedPress
		haptic={haptic}
		pressScale={pressScale}
		pressTranslateY={pressTranslateY}
		style={[
			{
				width: settings.width[size]
			},
			style as Style
		]}
		{...properties}>
		<Image
			url={image.uri}
			borderRadius={12}
			className=' mb-2'
			height={settings.height[size]}
			width={settings.width[size]}
		/>
		<Title numberOfLines={2} color={Color.white} weight='medium' size={'sm'}>
			{properties.title}
		</Title>

		<Title numberOfLines={1} weight='regular' size={'ssm'} color={Color.gray}>
			{properties.author}
		</Title>
	</AnimatedPress>
)

export default BookCard
