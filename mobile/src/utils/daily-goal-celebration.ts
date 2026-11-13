import type { ReadingHistoryType } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const getLocalDateKey = (date: Date = new Date()) => {
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const day = String(date.getDate()).padStart(2, '0')
	return `${year}-${month}-${day}`
}

export const getDailyGoalCelebrationKey = (
	goalMinutes: number,
	date: Date = new Date()
) => `${getLocalDateKey(date)}:${goalMinutes}`

export const getUnsyncedTodayReadingMs = (
	history: ReadingHistoryType[],
	excludeSessionId?: string,
	referenceDate: Date = new Date()
) => {
	const todayKey = getLocalDateKey(referenceDate)
	return history.reduce((sum, item) => {
		if (excludeSessionId && item.id === excludeSessionId) return sum
		const parsed = new Date(item.startDate)
		if (Number.isNaN(parsed.getTime()) || getLocalDateKey(parsed) !== todayKey) {
			return sum
		}
		return sum + Math.max(0, Number(item.readingTimeMs) || 0)
	}, 0)
}

interface DailyGoalCelebrationState {
	lastReaderKey: string | null
	lastProfileKey: string | null
	markReaderCelebrated: (key: string) => void
	markProfileCelebrated: (key: string) => void
}

export const useDailyGoalCelebrationStore = create<DailyGoalCelebrationState>()(
	persist(
		set => ({
			lastReaderKey: null,
			lastProfileKey: null,
			markReaderCelebrated: key => set({ lastReaderKey: key }),
			markProfileCelebrated: key => set({ lastProfileKey: key })
		}),
		{
			name: 'daily-goal-celebration-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
