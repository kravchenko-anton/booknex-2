import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { trackMetric } from '@/utils/metrics'
import { errorToast, successToast } from '@/utils/toast'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useFinishBook = (onFinishComplete: () => void) => {
	const { navigate } = useTypedNavigation()
	const queryClient = useQueryClient()
	const { mutateAsync: finishReading, isPending: finishReadingLoading } =
		useMutation({
			mutationKey: MutationKeys.book.finishReading,
			mutationFn: (slug: string) => api.user.finishReading(slug)
		})

	const onFinish = async (slug: string): Promise<boolean> => {
		if (finishReadingLoading) return false
		try {
			await finishReading(slug)
			onFinishComplete()
			successToast('Successfully finished')
			navigate('BookImpression', {
				slug
			})
			await queryClient.invalidateQueries({
				queryKey: QueryKeys.library
			})
			trackMetric('finish-reading')
			return true
		} catch (error) {
			errorToast(error, {
				scope: 'book:finish-reading',
				action: 'Finish reading book',
				extra: { slug }
			})
			return false
		}
	}

	return {
		onFinish,
		finishReadingLoading
	}
}
