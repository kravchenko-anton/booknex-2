import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import api from '@/api'
import { AnimatedPress, Title } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import { settings } from '@/ui/button/settings'
import { cn } from '@/utils'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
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
			<AnimatedPress
				haptic={false}
				pressScale={0.965}
				pressTranslateY={1.5}
				disabled={toggleSaveLoading}
				onPress={handlePress}
				className={cn(
					'flex-row items-center justify-center gap-2 rounded-lg',
					settings.padding.md,
					settings.colors.muted,
					toggleSaveLoading && 'opacity-70'
				)}>
				<Bookmarked
					width={settings.iconSize.md}
					height={settings.iconSize.md}
					stroke={Color.white}
					fill={isSaved ? Color.white : 'none'}
				/>
				<Title
					weight='semiBold'
					color={Color.white}
					size={settings.titleSize.md}>
					{isSaved ? 'Saved' : 'Save'}
				</Title>
			</AnimatedPress>
		</AnimatedView>
	)
}

export default SaveButton
