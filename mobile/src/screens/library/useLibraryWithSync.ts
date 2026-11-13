import api from '@/api'
import { compareReadingBooks } from '@/screens/library/compareReadingBooks'
import {
	syncPendingReadingHistory,
	useReadingProgressStore
} from '@/screens/reader/functions/useReadingProgress/progress-store'
import { useNetInfo } from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'
import { useQuery } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { syncPersonProperties } from '@/utils/posthog'
import { useEffect, useRef } from 'react'

export const useLibraryWithSync = () => {
	const isFocus = useIsFocused()
	const { isConnected } = useNetInfo()
	const history = useReadingProgressStore(state => state.history)
	const {
		data: library,
		isLoading,
		refetch
	} = useQuery({
		queryKey: QueryKeys.library,
		queryFn: async () =>
			(await syncPendingReadingHistory(dto => api.user.library(dto))).result,
		select: data => data.data,
		staleTime: 0,
		refetchOnMount: 'always',
		refetchOnWindowFocus: true,
		refetchOnReconnect: true
	})

	const wasReadyRef = useRef(Boolean(isConnected !== false && isFocus))

	useEffect(() => {
		const isReady = Boolean(isConnected !== false && isFocus)
		if (isReady && !wasReadyRef.current) {
			void refetch()
		}
		wasReadyRef.current = isReady
	}, [isConnected, isFocus, refetch])

	useEffect(() => {
		if (!library) return
		syncPersonProperties({
			reading_books_count: library.readingBooks.length,
			finished_books_count: library.finishedBooks.length,
			saved_books_count: library.savedBooks.length,
			has_read_book:
				library.readingBooks.length > 0 || library.finishedBooks.length > 0,
			current_reading_titles: library.readingBooks.slice(0, 10).map(b => b.title)
		})
	}, [library])

	return {
		library,
		isLoading,
		refetch,
		readingList: compareReadingBooks(library?.readingBooks || [], history)
	}
}
