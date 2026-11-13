import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import api from '@/api'
import { useSearchForm } from '@/screens/search/useSearchForm'
import { useQuery } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { useEffect } from 'react'

export const useSearch = () => {
	const { searchTerm, debouncedSearchTerm, control, clearSearch } =
		useSearchForm()
	const {
		data: books,
		isLoading: booksLoading,
		isSuccess
	} = useQuery({
		queryKey: QueryKeys.searchByTerm(debouncedSearchTerm),
		queryFn: () => api.catalog.search(debouncedSearchTerm),
		enabled: !!debouncedSearchTerm && debouncedSearchTerm.length >= 3,
		select: data => data.data
	})

	useEffect(() => {
		if (!isSuccess || !debouncedSearchTerm) return
		trackEvent('search_performed', {
			query: debouncedSearchTerm.trim().slice(0, 100),
			query_length: debouncedSearchTerm.trim().length,
			results_count: books?.length ?? 0,
			has_results: (books?.length ?? 0) > 0
		})
		trackMetric(
			'search',
			1,
			{ results_count: books?.length ?? 0 },
			{ skipPostHog: true }
		)
	}, [books?.length, debouncedSearchTerm, isSuccess])

	return { books, clearSearch, booksLoading, control, searchTerm }
}
