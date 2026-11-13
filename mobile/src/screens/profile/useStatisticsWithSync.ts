import api from '@/api'
import { syncPendingReadingHistory } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { useNetInfo } from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { syncPersonProperties } from '@/utils/posthog'
import { useEffect } from 'react'

export const useStatisticsWithSync = () => {
	const isFocus = useIsFocused()
	const { isConnected } = useNetInfo()
	const queryClient = useQueryClient()
	const {
		data: statistics,
		isLoading,
		refetch
	} = useQuery({
		queryKey: QueryKeys.userStatistics,
		queryFn: async () => {
			const { result, syncedCount } = await syncPendingReadingHistory(dto =>
				api.user.statistics(dto)
			)
			if (syncedCount > 0) {
				void queryClient.invalidateQueries({ queryKey: QueryKeys.library })
			}
			return result
		},
		select: data => data.data,
		staleTime: 0,
		refetchOnWindowFocus: true,
		refetchOnReconnect: true,
		refetchOnMount: true
	})

	useEffect(() => {
		if (isConnected && isFocus) void refetch()
	}, [isConnected, isFocus, refetch])

	useEffect(() => {
		if (!statistics) return
		const weekTotalMs = statistics.focusStats?.week?.totalTimeMs ?? 0
		const allTimeTotalMs = statistics.focusStats?.allTime?.totalTimeMs ?? 0
		syncPersonProperties({
			goal_minutes: statistics.goalMinutes,
			streak_days: statistics.userSteak,
			today_reading_time_ms: statistics.focusStats?.today?.totalTimeMs ?? 0,
			today_focus_time_ms: statistics.focusStats?.today?.focusTimeMs ?? 0,
			week_reading_time_ms: weekTotalMs,
			week_focus_time_ms: statistics.focusStats?.week?.focusTimeMs ?? 0,
			total_reading_time_ms: allTimeTotalMs,
			total_focus_time_ms: statistics.focusStats?.allTime?.focusTimeMs ?? 0,
			focus_percentage_all_time:
				statistics.focusStats?.allTime?.focusPercentage ?? 0,
			is_heavy_reader:
				weekTotalMs >= 120 * 60 * 1000 || allTimeTotalMs >= 300 * 60 * 1000
		})
	}, [statistics])

	return { isLoading, statistic: statistics, refetch }
}
