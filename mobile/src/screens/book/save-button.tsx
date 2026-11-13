import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import api from '@/api'
import { AnimatedIcon } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { Bookmarked } from '@/shared/icons/react-native'
import type { FC } from 'react'
import {
	ReduceMotion,
	useAnimatedStyle,
	useSharedValue,
	withSequence,
	withSpring,
	withTiming
} from 'react-native-reanimated'

interface SaveButtonProperties {
	slug: string
	bookTitle?: string
}

const SaveButton: FC<SaveButtonProperties> = ({ slug, bookTitle }) => {
	const queryClient = useQueryClient()
	const popScale = useSharedValue(1)

	const popStyle = useAnimatedStyle(() => ({
		transform: [{ scale: popScale.value }]
	}))

	const { mutateAsync: toggleSave, isPending: toggleSaveLoading } = useMutation(
		{
			mutationKey: MutationKeys.book.toggleSaveBySlug,
			mutationFn: (bookSlug: string) => api.user.toggleSave(bookSlug),
			onSuccess: async (_data, bookSlug) => {
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.book.isSaved(bookSlug)
				})
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.library
				})
				trackMetric('toggle-save', 1, { slug: bookSlug }, { skipPostHog: true })
			}
		}
	)

	const { data: isSaved } = useQuery({
		queryKey: QueryKeys.book.isSaved(slug),
		queryFn: () => api.user.isSaved(slug),
		select: data => data.data
	})

	const handlePress = () => {
		const wasSaved = !!isSaved
		haptics.selection()
		void toggleSave(slug)
			.then(() => {
				trackEvent('book_saved_toggled', {
					book_slug: slug,
					...(bookTitle ? { book_title: bookTitle } : {}),
					saved: !wasSaved,
					action: wasSaved ? 'unsave' : 'save'
				})
				if (!wasSaved) {
					haptics.success()
					popScale.value = withSequence(
						withTiming(1.2, { duration: 90, reduceMotion: ReduceMotion.Never }),
						withSpring(1, {
							mass: 0.6,
							stiffness: 380,
							damping: 16,
							reduceMotion: ReduceMotion.Never
						})
					)
				}
			})
			.catch(error => {
				errorToast(error, {
					scope: 'book:toggle-save',
					action: 'Toggle save book',
					extra: { slug }
				})
			})
	}

	return (
		<AnimatedView style={popStyle}>
			<AnimatedIcon
				variant='muted'
				icon={Bookmarked}
				fatness={2}
				haptic={false}
				disabled={toggleSaveLoading}
				size='md'
				className='ml-3'
				fill={!!isSaved}
				onPress={handlePress}
			/>
		</AnimatedView>
	)
}

export default SaveButton
