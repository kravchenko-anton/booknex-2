import { trackMetric } from '@/utils/metrics'
import api from '@/api'
import { AnimatedIcon } from '@/ui'
import * as Sentry from '@sentry/react-native'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { Bookmarked } from '@/shared/icons/react-native'

import type { FC } from 'react'

interface SaveButtonProperties {
	slug: string
}

const SaveButton: FC<SaveButtonProperties> = ({ slug }) => {
	const queryClient = useQueryClient()

	const { mutateAsync: toggleSave, isPending: toggleSaveLoading } = useMutation(
		{
			mutationKey: MutationKeys.book.toggleSaveBySlug,
			mutationFn: (slug: string) => api.user.toggleSave(slug),
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.book.isSaved(slug)
				})
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.library
				})
				trackMetric('toggle-save', 1, {
					tags: { slug }
				})
			}
		}
	)

	const { data: isSaved } = useQuery({
		queryKey: QueryKeys.book.isSaved(slug),
		queryFn: () => api.user.isSaved(slug),
		select: data => data.data
	})

	return (
		<AnimatedIcon
			variant='muted'
			icon={Bookmarked}
			fatness={2}
			disabled={toggleSaveLoading}
			size='md'
			className='ml-3'
			fill={!!isSaved}
			onPress={() => {
				void toggleSave(slug).catch(() => {
					// Error toast is already shown by the API interceptor.
				})
			}}
		/>
	)
}

export default SaveButton
