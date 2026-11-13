import {
	dayJsIndex,
	daysOfWeek,
	isThisWeek,
	pepTalks,
	startOfLocalDay
} from '../user.utils.js'
import type {
	FocusPeriodStats,
	UserStatistics,
	UserStatisticsFocusStats
} from '../../shared/api-client/index.js'
import { fromMinutesToMs } from '../../shared/utils/numberConvertor.js'

export interface CalculateUserStatisticsType {
	userHistory: {
		startDate: Date
		endDate: Date
		readingTimeMs: number
		focusTimeMs?: number
		totalTimeMs?: number
		progressDelta: number
		id: string
	}[]
	goalMinutes: number
	/** Injected for tests; defaults to now. */
	now?: Date
}

interface ResolvedSessionDurations {
	effectiveFocusMs: number
	ratioFocusMs: number
	ratioTotalMs: number
}

const resolveSessionDurations = (history: {
	readingTimeMs: number
	focusTimeMs?: number
	totalTimeMs?: number
}): ResolvedSessionDurations => {
	const rawFocus = Math.max(0, Number(history.focusTimeMs ?? 0) || 0)
	const rawTotal = Math.max(0, Number(history.totalTimeMs ?? 0) || 0)
	const hasFocusTelemetry = rawFocus > 0 || rawTotal > 0

	if (!hasFocusTelemetry) {
		// Pre-feature legacy rows have focusTimeMs=0 & totalTimeMs=0 in DB:
		// keep counting their readingTimeMs toward goals/streaks, but exclude
		// them from focus-percentage denominators.
		return {
			effectiveFocusMs: Math.max(0, Number(history.readingTimeMs) || 0),
			ratioFocusMs: 0,
			ratioTotalMs: 0
		}
	}

	const ratioTotalMs = Math.max(rawTotal, rawFocus)
	return {
		effectiveFocusMs: rawFocus,
		ratioFocusMs: rawFocus,
		ratioTotalMs
	}
}

const toFocusPeriodStats = (
	focusTimeMs: number,
	totalTimeMs: number
): FocusPeriodStats => {
	const safeTotal = Math.max(0, Math.round(totalTimeMs))
	const safeFocus = Math.min(safeTotal, Math.max(0, Math.round(focusTimeMs)))
	return {
		focusTimeMs: safeFocus,
		totalTimeMs: safeTotal,
		focusPercentage:
			safeTotal > 0
				? Math.min(100, Math.round((safeFocus / safeTotal) * 100))
				: 0
	}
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
	const todayKey = startOfLocalDay(now).toDateString()

	const progressByCurrentWeek = daysOfWeek.map(day => {
		const jsDay = dayJsIndex(day)
		const data = userHistory.reduce(
			(accumulator, history) => {
				const start = new Date(history.startDate)
				if (start.getDay() !== jsDay || !isThisWeek(start, now)) {
					return accumulator
				}
				const { effectiveFocusMs, ratioFocusMs, ratioTotalMs } =
					resolveSessionDurations(history)
				const readingTimeMs = accumulator.readingTimeMs + effectiveFocusMs
				const focusTimeMs = accumulator.focusTimeMs + ratioFocusMs
				const totalTimeMs = accumulator.totalTimeMs + ratioTotalMs
				return {
					readingTimeMs,
					focusTimeMs,
					totalTimeMs,
					dayProgress: goalMs > 0 ? (readingTimeMs / goalMs) * 100 : 0
				}
			},
			{ readingTimeMs: 0, focusTimeMs: 0, totalTimeMs: 0, dayProgress: 0 }
		)
		return {
			day,
			isCurrentDay: currentDayIndex === jsDay,
			readingTimeMs: data.readingTimeMs,
			focusTimeMs: data.focusTimeMs,
			totalTimeMs: data.totalTimeMs,
			dayProgress: Math.min(data.dayProgress, 100)
		}
	})

	let todayFocusMs = 0
	let todayTotalMs = 0
	let weekFocusMs = 0
	let weekTotalMs = 0
	let allTimeFocusMs = 0
	let allTimeTotalMs = 0

	const historyGroupedByDay = userHistory.reduce(
		(accumulator, history) => {
			const start = new Date(history.startDate)
			const date = start.toDateString()
			const day = accumulator[date] ?? { readingTimeMs: 0 }
			const { effectiveFocusMs, ratioFocusMs, ratioTotalMs } =
				resolveSessionDurations(history)

			if (date === todayKey) {
				todayFocusMs += ratioFocusMs
				todayTotalMs += ratioTotalMs
			}
			if (isThisWeek(start, now)) {
				weekFocusMs += ratioFocusMs
				weekTotalMs += ratioTotalMs
			}
			allTimeFocusMs += ratioFocusMs
			allTimeTotalMs += ratioTotalMs

			return {
				...accumulator,
				[date]: {
					readingTimeMs: day.readingTimeMs + effectiveFocusMs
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
	const focusStats: UserStatisticsFocusStats = {
		today: toFocusPeriodStats(todayFocusMs, todayTotalMs),
		week: toFocusPeriodStats(weekFocusMs, weekTotalMs),
		allTime: toFocusPeriodStats(allTimeFocusMs, allTimeTotalMs)
	}

	return {
		userSteak,
		pepTalk:
			pepTalks.find(pepTalk => userSteak < pepTalk.lessThan)?.text ??
			'Good result, keep it up!',
		progressByCurrentWeek,
		focusStats
	}
}
