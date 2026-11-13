import api from '@/api'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import type { UserStatistics } from '@/shared/api-client'
import { fromMinutesToMs } from '@/shared/utils/numberConvertor'
import { QueryKeys } from '@/shared/utils/query-keys'
import { FireworksCelebration } from '@/ui/fireworks/fireworks-celebration'
import {
	getDailyGoalCelebrationKey,
	getUnsyncedTodayReadingMs,
	useDailyGoalCelebrationStore
} from '@/utils/daily-goal-celebration'
import { haptics } from '@/utils/haptics'
import { syncPersonProperties, trackEvent } from '@/utils/posthog'
import { useQueryClient } from '@tanstack/react-query'
import type { AxiosResponse } from 'axios'
import { type FC, useCallback, useEffect, useRef, useState } from 'react'

interface ReaderGoalCelebrationProperties {
	sessionId: string
	getLiveSessionMs: () => number
	disabled?: boolean
}

export const ReaderGoalCelebration: FC<ReaderGoalCelebrationProperties> = ({
	sessionId,
	getLiveSessionMs,
	disabled = false
}) => {
	const queryClient = useQueryClient()
	const markReaderCelebrated = useDailyGoalCelebrationStore(
		state => state.markReaderCelebrated
	)

	const [stats, setStats] = useState<UserStatistics | null>(() => {
		const cached = queryClient.getQueryData<AxiosResponse<UserStatistics>>(
			QueryKeys.userStatistics
		)
		return cached?.data ?? null
	})
	const [celebrationState, setCelebrationState] = useState<{
		visible: boolean
		triggerKey: number
		subtitle: string
	}>({
		visible: false,
		triggerKey: 0,
		subtitle: ''
	})

	const wasBelowGoalRef = useRef<boolean | null>(null)

	useEffect(() => {
		let active = true
		void api.user
			.statistics([])
			.then(response => {
				if (!active) return
				setStats(response.data)
				queryClient.setQueryData(QueryKeys.userStatistics, response)
			})
			.catch(() => {
				// Fallback to cached stats if offline; cached state remains intact.
			})
		return () => {
			active = false
		}
	}, [queryClient])

	const checkGoalCompletion = useCallback(() => {
		if (!stats) return
		const goalMinutes = stats.goalMinutes || 10
		const goalMs = fromMinutesToMs(goalMinutes)
		if (goalMs <= 0) return

		const todayServerMs =
			stats.progressByCurrentWeek?.find(item => item.isCurrentDay)
				?.readingTimeMs ?? 0
		const unsyncedMs = getUnsyncedTodayReadingMs(
			useReadingProgressStore.getState().history,
			sessionId
		)
		const totalTodayMs = todayServerMs + unsyncedMs + getLiveSessionMs()
		const celebrationKey = getDailyGoalCelebrationKey(goalMinutes)
		const alreadyCelebrated =
			useDailyGoalCelebrationStore.getState().lastReaderKey === celebrationKey

		if (wasBelowGoalRef.current === null) {
			wasBelowGoalRef.current = totalTodayMs < goalMs
			return
		}

		if (
			wasBelowGoalRef.current &&
			totalTodayMs >= goalMs &&
			!alreadyCelebrated
		) {
			wasBelowGoalRef.current = false
			markReaderCelebrated(celebrationKey)

			const nextStreak =
				todayServerMs >= goalMs
					? Math.max(1, stats.userSteak || 0)
					: (stats.userSteak || 0) + 1
			const streakLabel =
				nextStreak === 1 ? '1 day streak' : `${nextStreak} days streak`

			haptics.celebrate()
			trackEvent('daily_goal_completed', {
				goal_minutes: goalMinutes,
				streak_days: nextStreak,
				reading_time_ms: totalTodayMs,
				source: 'reader'
			})
			syncPersonProperties({
				goal_minutes: goalMinutes,
				streak_days: nextStreak
			})
			setCelebrationState(previous => ({
				visible: true,
				triggerKey: previous.triggerKey + 1,
				subtitle: `${goalMinutes} min today · ${streakLabel}`
			}))
		}
	}, [getLiveSessionMs, markReaderCelebrated, sessionId, stats])

	useEffect(() => {
		if (!stats || disabled) return
		checkGoalCompletion()
		const interval = setInterval(checkGoalCompletion, 1000)
		return () => clearInterval(interval)
	}, [checkGoalCompletion, disabled, stats])

	return (
		<FireworksCelebration
			visible={celebrationState.visible}
			triggerKey={celebrationState.triggerKey}
			title='Daily goal completed!'
			subtitle={celebrationState.subtitle}
			showBanner
			onFinish={() =>
				setCelebrationState(previous => ({ ...previous, visible: false }))
			}
		/>
	)
}
