import api from '@/api'
import { AnimatedPress, Title } from '@/ui'
import { SvgButton } from '@/ui/svg-button/svg-button'
import { useQuery } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
import type { FunctionType } from '@/shared/types'
import { QueryKeys } from '@/shared/utils/query-keys'
import { ChevronRight } from '@/shared/icons/react-native'
import type { FC } from 'react'
import { View } from 'react-native'

interface ManageRecommendationProperties {
	onManagePress: FunctionType
}

const ManageRecommendationMenu: FC<ManageRecommendationProperties> = ({
	onManagePress
}) => {
	const { data: selectedGenres } = useQuery({
		queryKey: QueryKeys.recommendationGenres,
		queryFn: () => api.recommendation.currentRecommendation(),
		select: data => data.data
	})
	if (!selectedGenres) return null
	return (
		<AnimatedPress
			haptic='light'
			pressScale={0.98}
			pressTranslateY={1}
			onPress={onManagePress}
			className='bg-foreground border-bordered mx-2 mb-2 mt-6 rounded-2xl border-[1px] px-4 py-4'>
			<View className='flex-row items-center justify-between'>
				<Title size='lg' color={Color.white} weight='semiBold'>
					Recommendations
				</Title>
				<View className='flex-row items-center gap-1'>
					<Title size='sm' color={Color.gray} weight='medium'>
						Manage
					</Title>
					<ChevronRight width={16} height={16} stroke={Color.gray} />
				</View>
			</View>
			<Title
				weight='regular'
				className='mb-3 mt-1'
				numberOfLines={2}
				size='sm'
				color={Color.gray}>
				Genres that shape the books you see next
			</Title>
			<View pointerEvents='none' className='flex-row flex-wrap gap-2'>
				{selectedGenres.map(genre => (
					<SvgButton
						size='sm'
						altEmoji={genre.emoji}
						key={genre.id}
						svgUri={genre.icon}
						title={genre.name}
					/>
				))}
			</View>
		</AnimatedPress>
	)
}

export default ManageRecommendationMenu
