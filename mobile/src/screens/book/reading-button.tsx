import { trackMetric } from '@/utils/metrics'
import { addAnalyticsBreadcrumb, trackEvent } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import { Button } from '@/ui'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { Book } from '@/shared/icons/react-native'
import type { FC } from 'react'

interface BookReadingButtonProperties {
	slug: string
	bookTitle?: string
	author?: string
	genres?: string[]
}

const ReadingButton: FC<BookReadingButtonProperties> = ({
	slug,
	bookTitle,
	author,
	genres
}) => {
	const { navigate } = useTypedNavigation()
	const queryClient = useQueryClient()
	const { mutateAsync: startReading, isPending: startReadingLoading } =
		useMutation({
			mutationKey: MutationKeys.book.startReadingBySlug(slug),
			mutationFn: (slug: string) => api.user.startReading(slug),
			onSuccess: () => {
				trackEvent('book_started', {
					book_slug: slug,
					...(bookTitle ? { book_title: bookTitle } : {}),
					...(author ? { book_author: author } : {}),
					...(genres?.length ? { genres } : {}),
					source: 'book_screen'
				})
				trackMetric('start-reading', 1, { slug }, { skipPostHog: true })
				addAnalyticsBreadcrumb(`Started reading ${bookTitle || slug}`, {
					book_slug: slug
				})
				queryClient.invalidateQueries({
					queryKey: QueryKeys.library
				})
			}
		})

	const startReadingBook = async () => {
		try {
			await startReading(slug)
			await queryClient.invalidateQueries({
				queryKey: QueryKeys.library
			})
			navigate('Reader', { slug, initialScrollPosition: 0 })
		} catch (error) {
			errorToast(error, {
				scope: 'book:start-reading',
				action: 'Start reading book',
				extra: { slug }
			})
		}
	}

	return (
		<Button
			icon={Book}
			isLoading={startReadingLoading}
			className='flex-1'
			variant='primary'
			size='md'
			onPress={startReadingBook}>
			{startReadingLoading ? 'Loading...' : 'Start Reading'}
		</Button>
	)
}

export default ReadingButton
