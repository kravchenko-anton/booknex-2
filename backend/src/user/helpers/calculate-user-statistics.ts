import {
	dayJsIndex,
	daysOfWeek,
	isThisWeek,
	pepTalks,
	startOfLocalDay
} from '../user.utils.js'
import type { UserStatistics } from '../../shared/api-client/index.js'
import { fromMinutesToMs } from '../../shared/utils/numberConvertor.js'

export interface CalculateUserStatisticsType {
	userHistory: {
		startDate: Date
		endDate: Date
		readingTimeMs: number
		progressDelta: number
		id: string
	}[]
	goalMinutes: number
	/** Injected for tests; defaults to now. */
	now?: Date
}

const consecutiveStreak = (
	metGoalDates: Set<string>,
	now: Date
): number => {
	const today = startOfLocalDay(now)
	const yesterday = new Date(today)
	yesterday.setDate(today.getDate() - 1)

	const todayKey = today.toDateString()
	const yesterdayKey = yesterday.toDateString()

	let cursor: Date | null = null
	if (metGoalDates.has(todayKey)) cursor = today
	else if (metGoalDates.has(yesterdayKey)) cursor = yesterday
	else return 0

	let streak = 0
	while (metGoalDates.has(cursor.toDateString())) {
		streak += 1
		cursor = new Date(cursor)
		cursor.setDate(cursor.getDate() - 1)
	}
	return streak
}

export const calculateUserStatistics = ({
	userHistory,
	goalMinutes,
	now = new Date()
}: CalculateUserStatisticsType): Omit<UserStatistics, 'goalMinutes'> => {
	const goalMs = fromMinutesToMs(goalMinutes)
	const currentDayIndex = now.getDay()

	const progressByCurrentWeek = daysOfWeek.map(day => {
		const jsDay = dayJsIndex(day)
		const data = userHistory.reduce(
			(accumulator, history) => {
				const start = new Date(history.startDate)
				if (start.getDay() !== jsDay || !isThisWeek(start, now)) {
					return accumulator
				}
				const readingTimeMs = accumulator.readingTimeMs + history.readingTimeMs
				return {
					readingTimeMs,
					dayProgress: (readingTimeMs / goalMs) * 100
				}
			},
			{ readingTimeMs: 0, dayProgress: 0 }
		)
		return {
			day,
			isCurrentDay: currentDayIndex === jsDay,
			readingTimeMs: data.readingTimeMs,
			dayProgress: Math.min(data.dayProgress, 100)
		}
	})

	const historyGroupedByDay = userHistory.reduce(
		(accumulator, history) => {
			const date = new Date(history.startDate).toDateString()
			const day = accumulator[date] ?? { readingTimeMs: 0 }
			return {
				...accumulator,
				[date]: {
					readingTimeMs: day.readingTimeMs + history.readingTimeMs
				}
			}
		},
		{} as Record<string, { readingTimeMs: number }>
	)

	const metGoalDates = new Set(
		Object.entries(historyGroupedByDay)
			.filter(([, day]) => day.readingTimeMs >= goalMs)
			.map(([date]) => date)
	)

	const userSteak = consecutiveStreak(metGoalDates, now)

	return {
		userSteak,
		pepTalk:
			pepTalks.find(pepTalk => userSteak < pepTalk.lessThan)?.text ??
			'Good result, keep it up!',
		progressByCurrentWeek
	}
}
