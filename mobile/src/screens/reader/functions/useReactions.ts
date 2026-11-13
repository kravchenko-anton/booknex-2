import api from '@/api'
import type { CreateReaction } from '@/shared/api-client'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const useReactions = (bookSlug: string) => {
	const queryClient = useQueryClient()

	const {
		mutateAsync: createReactionMutation,
		isPending: createReactionLoading
	} = useMutation({
		mutationKey: MutationKeys.reaction.create,
		mutationFn: (data: CreateReaction) => api.reaction.create(data),
		onSuccess: async (_response, variables) => {
			haptics.success()
			trackEvent('reaction_created', {
				book_slug: bookSlug,
				reaction_type: variables.type,
				text_length: variables.text?.length ?? 0
			})
			await queryClient.invalidateQueries({
				queryKey: QueryKeys.reaction.bySlug(bookSlug)
			})
			trackMetric(
				'create-reaction',
				1,
				{ book_slug: bookSlug, reaction_type: variables.type },
				{ skipPostHog: true }
			)
		}
	})

	const createReaction = (data: CreateReaction) => {
		if (createReactionLoading) {
			errorToast('Please wait a moment')
			return
		}
		void createReactionMutation(data).catch(error => {
			errorToast(error, {
				scope: 'reader:create-reaction',
				action: 'Save reaction/highlight',
				extra: { slug: bookSlug }
			})
		})
	}

	const { data: reactionBookList } = useQuery({
		queryKey: QueryKeys.reaction.bySlug(bookSlug),
		queryFn: () => api.reaction.reactionByBook(bookSlug),
		select: data => data.data,
		enabled: !!bookSlug,
		networkMode: 'offlineFirst',
		gcTime: Number.MAX_SAFE_INTEGER
	})

	return {
		createReaction,
		reactionBookList,
		isLoading: createReactionLoading
	}
}
