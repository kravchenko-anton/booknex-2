import api from '@/api'
import { compareReadingBooks } from '@/screens/library/compareReadingBooks'
import {
	asReadingHistory,
	useReadingProgressStore
} from '@/screens/reader/functions/useReadingProgress/progress-store'
import { useNetInfo } from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'
import { useQuery } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { useEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'

export const useLibraryWithSync = () => {
	const isFocus = useIsFocused()
	const { isConnected } = useNetInfo()
	const { history, clearHistory } = useReadingProgressStore(
		useShallow(state => ({
			history: state.history,
			clearHistory: state.clearHistory
		}))
	)
	const pendingClear = useRef(false)
	const {
		data: library,
		isLoading,
		refetch,
		isSuccess
	} = useQuery({
		queryKey: QueryKeys.library,
		queryFn: () => {
			pendingClear.current = history.length > 0
			return api.user.library(asReadingHistory(history))
		},
		select: data => data.data,
		staleTime: 0,
		refetchOnMount: history.length > 0,
		refetchOnWindowFocus: history.length > 0
	})

	useEffect(() => {
		if (!isSuccess || !isFocus || !pendingClear.current) return
		pendingClear.current = false
		clearHistory()
	}, [isSuccess, isFocus, clearHistory])

	useEffect(() => {
		if (isConnected && isFocus) refetch()
	}, [])
	return {
		library,
		isLoading,
		refetch,
		readingList: compareReadingBooks(library?.readingBooks || [], history)
	}
}
