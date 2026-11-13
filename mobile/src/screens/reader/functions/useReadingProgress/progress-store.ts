import type { CompareReadingBooksType } from '@/screens/library/compareReadingBooks'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import type {
	FocusPeriodStats,
	UserLibraryOutput,
	UserStatistics,
	UserStatisticsFocusStats
} from '@/shared/api-client'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type libraryType =
	| (Omit<UserLibraryOutput, 'readingBooks'> & {
			readingBooks: CompareReadingBooksType[]
	  })
	| null

export interface ReadingHistoryType {
	id: string
	bookSlug: string
	startProgress: number
	endProgress: number
	progressDelta: number
	scrollPosition: number
	startDate: string
	endDate: string
	readingTimeMs: number
	focusTimeMs?: number
	totalTimeMs?: number
	startFromReadingScreen: boolean
}

export interface DailyFocusAccumulator {
	focusMs: number
	totalMs: number
}

export interface FocusStatsCache {
	byDate: Record<string, DailyFocusAccumulator>
	sessionApplied: Record<
		string,
		{ dateKey: string; focusMs: number; totalMs: number }
	>
	allTimeFocusMs: number
	allTimeTotalMs: number
}

const emptyFocusStatsCache = (): FocusStatsCache => ({
	byDate: {},
	sessionApplied: {},
	allTimeFocusMs: 0,
	allTimeTotalMs: 0
})

export const toLocalDateKey = (dateInput: string | Date): string => {
	const d = dateInput instanceof Date ? dateInput : new Date(dateInput)
	const safeDate = Number.isNaN(d.getTime()) ? new Date() : d
	const year = safeDate.getFullYear()
	const month = String(safeDate.getMonth() + 1).padStart(2, '0')
	const day = String(safeDate.getDate()).padStart(2, '0')
	return `${year}-${month}-${day}`
}

const isDateKeyInCurrentWeek = (dateKey: string, now: Date): boolean => {
	const [y, m, d] = dateKey.split('-').map(Number)
	if (!y || !m || !d) return false
	const target = new Date(y, m - 1, d)
	const startOfWeek = new Date(now)
	const mondayOffset = (now.getDay() + 6) % 7
	startOfWeek.setHours(0, 0, 0, 0)
	startOfWeek.setDate(now.getDate() - mondayOffset)
	const endOfWeek = new Date(startOfWeek)
	endOfWeek.setDate(startOfWeek.getDate() + 7)
	return target >= startOfWeek && target < endOfWeek
}

const toPeriodStats = (focusMs: number, totalMs: number): FocusPeriodStats => {
	const safeTotal = Math.max(0, Math.round(totalMs))
	const safeFocus = Math.min(safeTotal, Math.max(0, Math.round(focusMs)))
	return {
		focusTimeMs: safeFocus,
		totalTimeMs: safeTotal,
		focusPercentage:
			safeTotal > 0 ? Math.min(100, Math.round((safeFocus / safeTotal) * 100)) : 0
	}
}

const resolveSessionFocusAndTotal = (item: ReadingHistoryType) => {
	const focusMs = Math.max(
		0,
		Math.round(Number(item.focusTimeMs ?? item.readingTimeMs) || 0)
	)
	const totalMs = Math.max(
		focusMs,
		Math.round(Number(item.totalTimeMs ?? item.readingTimeMs) || 0)
	)
	return { focusMs, totalMs }
}

const updateFocusStatsCacheForSession = (
	cache: FocusStatsCache | undefined,
	session: ReadingHistoryType
): FocusStatsCache => {
	const current = cache ?? emptyFocusStatsCache()
	const { focusMs: nextFocus, totalMs: nextTotal } =
		resolveSessionFocusAndTotal(session)
	const prev = current.sessionApplied[session.id]

	if (nextTotal === 0 && !prev) return current

	const nextDateKey = toLocalDateKey(session.startDate)
	const nextByDate: Record<string, DailyFocusAccumulator> = { ...current.byDate }

	if (prev && prev.dateKey !== nextDateKey) {
		const prevBucket = nextByDate[prev.dateKey] ?? { focusMs: 0, totalMs: 0 }
		nextByDate[prev.dateKey] = {
			focusMs: Math.max(0, prevBucket.focusMs - prev.focusMs),
			totalMs: Math.max(0, prevBucket.totalMs - prev.totalMs)
		}
		const targetBucket = nextByDate[nextDateKey] ?? { focusMs: 0, totalMs: 0 }
		nextByDate[nextDateKey] = {
			focusMs: targetBucket.focusMs + nextFocus,
			totalMs: targetBucket.totalMs + nextTotal
		}
	} else {
		const deltaFocusForDate = nextFocus - (prev?.focusMs ?? 0)
		const deltaTotalForDate = nextTotal - (prev?.totalMs ?? 0)
		const targetBucket = nextByDate[nextDateKey] ?? { focusMs: 0, totalMs: 0 }
		nextByDate[nextDateKey] = {
			focusMs: Math.max(0, targetBucket.focusMs + deltaFocusForDate),
			totalMs: Math.max(0, targetBucket.totalMs + deltaTotalForDate)
		}
	}

	const deltaFocusAll = nextFocus - (prev?.focusMs ?? 0)
	const deltaTotalAll = nextTotal - (prev?.totalMs ?? 0)

	// Keep the last 21 days in byDate / sessionApplied while preserving allTime accumulators
	const cutoff = new Date()
	cutoff.setDate(cutoff.getDate() - 21)
	const cutoffKey = toLocalDateKey(cutoff)

	const nextSessionApplied = {
		...current.sessionApplied,
		[session.id]: { dateKey: nextDateKey, focusMs: nextFocus, totalMs: nextTotal }
	}
	for (const key of Object.keys(nextByDate)) {
		if (key < cutoffKey) delete nextByDate[key]
	}
	for (const [id, entry] of Object.entries(nextSessionApplied)) {
		if (entry.dateKey < cutoffKey) delete nextSessionApplied[id]
	}

	return {
		byDate: nextByDate,
		sessionApplied: nextSessionApplied,
		allTimeFocusMs: Math.max(0, current.allTimeFocusMs + deltaFocusAll),
		allTimeTotalMs: Math.max(0, current.allTimeTotalMs + deltaTotalAll)
	}
}

export const getEffectiveFocusStats = (
	statistics?: UserStatistics | null,
	cache?: FocusStatsCache,
	unsyncedHistory: ReadingHistoryType[] = [],
	now: Date = new Date()
): UserStatisticsFocusStats => {
	const resolvedCache = cache ?? emptyFocusStatsCache()
	const todayKey = toLocalDateKey(now)

	const localToday = resolvedCache.byDate[todayKey] ?? {
		focusMs: 0,
		totalMs: 0
	}
	let localWeekFocus = 0
	let localWeekTotal = 0
	for (const [dateKey, entry] of Object.entries(resolvedCache.byDate)) {
		if (isDateKeyInCurrentWeek(dateKey, now)) {
			localWeekFocus += entry.focusMs
			localWeekTotal += entry.totalMs
		}
	}

	let pendingTodayFocus = 0
	let pendingTodayTotal = 0
	let pendingWeekFocus = 0
	let pendingWeekTotal = 0
	let pendingAllFocus = 0
	let pendingAllTotal = 0
	for (const item of unsyncedHistory) {
		const { focusMs, totalMs } = resolveSessionFocusAndTotal(item)
		const dateKey = toLocalDateKey(item.startDate)
		if (dateKey === todayKey) {
			pendingTodayFocus += focusMs
			pendingTodayTotal += totalMs
		}
		if (isDateKeyInCurrentWeek(dateKey, now)) {
			pendingWeekFocus += focusMs
			pendingWeekTotal += totalMs
		}
		pendingAllFocus += focusMs
		pendingAllTotal += totalMs
	}

	const server = statistics?.focusStats
	const todayFocus = Math.max(
		(server?.today.focusTimeMs ?? 0) + pendingTodayFocus,
		localToday.focusMs
	)
	const todayTotal = Math.max(
		(server?.today.totalTimeMs ?? 0) + pendingTodayTotal,
		localToday.totalMs
	)
	const weekFocus = Math.max(
		(server?.week.focusTimeMs ?? 0) + pendingWeekFocus,
		localWeekFocus
	)
	const weekTotal = Math.max(
		(server?.week.totalTimeMs ?? 0) + pendingWeekTotal,
		localWeekTotal
	)
	const allFocus = Math.max(
		(server?.allTime.focusTimeMs ?? 0) + pendingAllFocus,
		resolvedCache.allTimeFocusMs
	)
	const allTotal = Math.max(
		(server?.allTime.totalTimeMs ?? 0) + pendingAllTotal,
		resolvedCache.allTimeTotalMs
	)

	return {
		today: toPeriodStats(todayFocus, todayTotal),
		week: toPeriodStats(weekFocus, weekTotal),
		allTime: toPeriodStats(allFocus, allTotal)
	}
}

export function asReadingHistory(history: ReadingHistoryType[]) {
	return history.map(item => {
		const { focusMs, totalMs } = resolveSessionFocusAndTotal(item)
		return {
			clientSessionId: item.id,
			startDate: item.startDate,
			endDate: item.endDate,
			startProgress: item.startProgress,
			endProgress: item.endProgress,
			progressDelta: item.progressDelta,
			readingTimeMs: focusMs,
			focusTimeMs: focusMs,
			totalTimeMs: totalMs,
			scrollPosition: Math.max(0, Math.round(Number(item.scrollPosition) || 0)),
			bookId: item.bookSlug
		}
	})
}

/**
 * Sends a snapshot of unsent local reading sessions and clears only those unchanged
 * entries on success so sessions updated while the request is in flight are preserved.
 */
export async function syncPendingReadingHistory<T>(
	request: (payload: ReturnType<typeof asReadingHistory>) => Promise<T>
) {
	const snapshot = useReadingProgressStore.getState().history
	const result = await request(asReadingHistory(snapshot))
	if (snapshot.length > 0) {
		useReadingProgressStore.getState().clearSyncedSnapshot(
			snapshot.map(item => ({
				id: item.id,
				endDate: item.endDate,
				readingTimeMs: item.readingTimeMs,
				focusTimeMs: item.focusTimeMs,
				totalTimeMs: item.totalTimeMs
			}))
		)
	}
	return { result, syncedCount: snapshot.length }
}

interface ReadingProgressStoreType {
	history: ReadingHistoryType[]
	statistics: UserStatistics | null
	library: libraryType
	focusStatsCache: FocusStatsCache
}

const initialState: ReadingProgressStoreType = {
	history: [],
	statistics: null,
	library: null,
	focusStatsCache: emptyFocusStatsCache()
}

interface ReadingProgressStoreActionsType {
	newProgress: (history: ReadingHistoryType) => void
	clearHistory: () => void
	clearSyncedHistory: (ids: string[]) => void
	clearSyncedSnapshot: (
		entries: Pick<
			ReadingHistoryType,
			'id' | 'endDate' | 'readingTimeMs' | 'focusTimeMs' | 'totalTimeMs'
		>[]
	) => void
	updateStartFromReadingScreen: (
		data: Pick<ReadingHistoryType, 'id'> & { startFromReadingScreen: boolean }
	) => void
}
export const useReadingProgressStore = create<
	ReadingProgressStoreType & ReadingProgressStoreActionsType
>()(
	persist(
		(set, getState) => ({
			...initialState,
			newProgress: newHistory => {
				const history = getState().history
				const nextCache = updateFocusStatsCacheForSession(
					getState().focusStatsCache,
					newHistory
				)
				if (history.some(h => h.id === newHistory.id)) {
					return set(state => ({
						...state,
						focusStatsCache: nextCache,
						history: state.history.map(({ ...h }) =>
							h.id === newHistory.id ? newHistory : h
						)
					}))
				}

				set(state => ({
					...state,
					focusStatsCache: nextCache,
					history: [...state.history, newHistory]
				}))
			},
			clearHistory: () =>
				set(({ history, ...state }) => ({
					...state,
					history: [],
					focusStatsCache: emptyFocusStatsCache()
				})),
			clearSyncedHistory: (ids: string[]) => {
				if (ids.length === 0) return
				const syncedIds = new Set(ids)
				set(state => ({
					...state,
					history: state.history.filter(item => !syncedIds.has(item.id))
				}))
			},
			clearSyncedSnapshot: entries => {
				if (entries.length === 0) return
				const sentById = new Map(entries.map(entry => [entry.id, entry]))
				set(state => ({
					...state,
					history: state.history.filter(item => {
						const sent = sentById.get(item.id)
						if (!sent) return true
						return (
							String(item.endDate) !== String(sent.endDate) ||
							item.readingTimeMs !== sent.readingTimeMs ||
							(item.focusTimeMs ?? 0) !== (sent.focusTimeMs ?? 0) ||
							(item.totalTimeMs ?? 0) !== (sent.totalTimeMs ?? 0)
						)
					})
				}))
			},
			updateStartFromReadingScreen: (
				data: Pick<ReadingHistoryType, 'id' | 'startFromReadingScreen'>
			) =>
				set(state => ({
					...state,
					history: state.history.map(({ ...h }) =>
						h.id === data.id
							? { ...h, startFromReadingScreen: data.startFromReadingScreen }
							: h
					)
				}))
		}),
		{
			name: 'reading-progress-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
