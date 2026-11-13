import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import { useTabBarInset } from '@/navigation/use-tab-bar-inset'
import { Button, Icon, Loader, ScrollLayout, Title } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { haptics } from '@/utils/haptics'
import { errorToast, successToast } from '@/utils/toast'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { UpdateRecommendationDto } from '@/shared/api-client'
import { SvgButton } from '@/ui/svg-button/svg-button'
import { Color } from '@/shared/colors'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { syncPersonProperties, trackEvent } from '@/utils/posthog'
import { Close } from '@/shared/icons/react-native'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import {
	ReduceMotion,
	useAnimatedStyle,
	useSharedValue,
	withSequence,
	withTiming
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const UpdateRecommendation = () => {
	const queryClient = useQueryClient()
	const { bottom } = useSafeAreaInsets()
	const tabInset = useTabBarInset()
	const [selectedGenres, setSelectedGenres] = useState<string[]>([])
	const [prefilled, setPrefilled] = useState(false)
	const shakeX = useSharedValue(0)

	const shakeStyle = useAnimatedStyle(() => ({
		transform: [{ translateX: shakeX.value }]
	}))

	const triggerLimitShake = () => {
		haptics.warning()
		shakeX.value = withSequence(
			withTiming(-5, { duration: 40, reduceMotion: ReduceMotion.Never }),
			withTiming(5, { duration: 40, reduceMotion: ReduceMotion.Never }),
			withTiming(-3, { duration: 40, reduceMotion: ReduceMotion.Never }),
			withTiming(0, { duration: 40, reduceMotion: ReduceMotion.Never })
		)
	}

	const { data: genres } = useQuery({
		queryKey: QueryKeys.genres.key,
		queryFn: () => api.genre.catalog(),
		select: data => data.data
	})
	const { data: currentGenres, isLoading: currentLoading } = useQuery({
		queryKey: QueryKeys.recommendationGenres,
		queryFn: () => api.recommendation.currentRecommendation(),
		select: data => data.data
	})

	useEffect(() => {
		if (prefilled || !currentGenres) return
		setSelectedGenres(currentGenres.map(genre => genre.id))
		setPrefilled(true)
	}, [currentGenres, prefilled])

	const { mutateAsync: update, isPending: updateLoading } = useMutation({
		mutationKey: MutationKeys.recommendation.update,
		mutationFn: (dto: UpdateRecommendationDto) =>
			api.recommendation.updateRecommendation(dto),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: QueryKeys.recommendationGenres
			})
			successToast('Recommendation updated')
		}
	})
	const { navigate } = useTypedNavigation()
	const footerOffset = Math.max(tabInset, bottom + 12)

	if (!genres || currentLoading) return <Loader />
	return (
		<View className='flex-1'>
			<ScrollLayout
				className='px-4 pt-2'
				contentContainerStyle={{ paddingBottom: footerOffset + 72 }}>
				<View className='mb-5 flex-row items-start justify-between'>
					<View className='mr-3 flex-1'>
						<Title size='xxl' weight='bold' numberOfLines={2}>
							Your next goal
						</Title>
						<Title
							size='md'
							numberOfLines={2}
							weight='regular'
							color={Color.gray}
							className='mt-1'>
							Select 3 genres for better recommendations
						</Title>
					</View>
					<Icon
						variant='muted'
						icon={Close}
						size='sm'
						onPress={() => navigate('Featured')}
					/>
				</View>
				<AnimatedView style={shakeStyle} className='flex-row flex-wrap gap-2'>
					{genres.map(genre => {
						const selected = selectedGenres.includes(genre.id)
						return (
							<SvgButton
								altEmoji={genre.emoji}
								title={genre.name}
								svgUri={genre.icon}
								key={genre.id}
								size='md'
								haptic={false}
								variant={selected ? 'primary' : 'muted'}
								onPress={() => {
									if (selected) {
										haptics.soft()
										setSelectedGenres(
											selectedGenres.filter(id => id !== genre.id)
										)
										return
									}
									if (selectedGenres.length < 3) {
										const next = [...selectedGenres, genre.id]
										if (next.length === 3) {
											haptics.medium()
										} else {
											haptics.selection()
										}
										setSelectedGenres(next)
										return
									}
									triggerLimitShake()
								}}
							/>
						)
					})}
				</AnimatedView>
			</ScrollLayout>
			<View
				className='absolute left-4 right-4'
				style={{ bottom: footerOffset }}>
				<Button
					disabled={selectedGenres.length !== 3}
					variant='primary'
					isLoading={updateLoading}
					size='lg'
					onPress={async () => {
						try {
							await update({ genreSlugs: selectedGenres })
							const selectedGenreNames =
								genres
									?.filter(genre => selectedGenres.includes(genre.id))
									.map(genre => genre.name) ?? []
							trackEvent('recommendations_updated', {
								genres_count: selectedGenres.length,
								genre_ids: selectedGenres,
								genre_names: selectedGenreNames
							})
							syncPersonProperties({
								selected_genres: selectedGenreNames,
								selected_genres_count: selectedGenreNames.length
							})
							await queryClient.invalidateQueries({
								queryKey: QueryKeys.featured
							})
							navigate('Featured')
						} catch (error) {
							errorToast(error, {
								scope: 'recommendation:update',
								action: 'Save genre recommendations',
								extra: { selectedGenres }
							})
						}
					}}>
					{`Save ${selectedGenres.length}/3`}
				</Button>
			</View>
		</View>
	)
}

export default UpdateRecommendation
