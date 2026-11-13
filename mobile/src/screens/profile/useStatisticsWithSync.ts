import api from '@/api'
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

export const useStatisticsWithSync = () => {
	const isFocus = useIsFocused()
	const { isConnected } = useNetInfo()
	const { history = [], clearHistory } = useReadingProgressStore(
		useShallow(state => ({
			history: state.history,
			clearHistory: state.clearHistory
		}))
	)
	const pendingClear = useRef(false)
	const {
		data: statistics,
		isLoading,
		refetch,
		isSuccess
	} = useQuery({
		queryKey: QueryKeys.userStatistics,
		queryFn: () => {
			pendingClear.current = history.length > 0
			return api.user.statistics(asReadingHistory(history))
		},
		select: data => data.data,
		staleTime: 0,
		refetchOnWindowFocus: true,
		refetchOnReconnect: true,
		refetchOnMount: true
	})

	useEffect(() => {
		if (!isSuccess || !pendingClear.current) return
		pendingClear.current = false
		clearHistory()
	}, [isSuccess, clearHistory])

	useEffect(() => {
		if (isConnected && isFocus) void refetch()
	}, [isConnected, isFocus, refetch])

	return { isLoading, statistic: statistics, refetch }
}
