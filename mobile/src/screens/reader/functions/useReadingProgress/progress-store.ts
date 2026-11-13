import type { CompareReadingBooksType } from '@/screens/library/compareReadingBooks'
import { zustandStorage } from '@/utils/mmkv-wrapper'
import type { UserLibraryOutput, UserStatistics } from '@/shared/api-client'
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
	startFromReadingScreen: boolean
}
export function asReadingHistory(history: ReadingHistoryType[]) {
	return history.map(item => ({
		clientSessionId: item.id,
		startDate: item.startDate,
		endDate: item.endDate,
		startProgress: item.startProgress,
		endProgress: item.endProgress,
		progressDelta: item.progressDelta,
		readingTimeMs: Math.max(0, Math.round(Number(item.readingTimeMs) || 0)),
		scrollPosition: Math.max(0, Math.round(Number(item.scrollPosition) || 0)),
		bookId: item.bookSlug
	}))
}

/**
 * Sends a snapshot of unsent local reading sessions and clears only those IDs on success
 * so sessions recorded while the request is in flight are preserved.
 */
export async function syncPendingReadingHistory<T>(
	request: (payload: ReturnType<typeof asReadingHistory>) => Promise<T>
) {
	const snapshot = useReadingProgressStore.getState().history
	const syncedIds = snapshot.map(item => item.id)
	const result = await request(asReadingHistory(snapshot))
	if (syncedIds.length > 0) {
		useReadingProgressStore.getState().clearSyncedHistory(syncedIds)
	}
	return { result, syncedCount: syncedIds.length }
}

interface ReadingProgressStoreType {
	history: ReadingHistoryType[]
	statistics: UserStatistics | null
	library: libraryType
}

const initialState: ReadingProgressStoreType = {
	history: [],
	statistics: null,
	library: null
}

interface ReadingProgressStoreActionsType {
	newProgress: (history: ReadingHistoryType) => void
	clearHistory: () => void
	clearSyncedHistory: (ids: string[]) => void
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
				if (history.some(h => h.id === newHistory.id)) {
					return set(state => ({
						...state,
						history: state.history.map(({ ...h }) =>
							h.id === newHistory.id ? newHistory : h
						)
					}))
				}

				set(state => ({
					...state,
					history: [...state.history, newHistory]
				}))
			},
			clearHistory: () =>
				set(({ history, ...state }) => ({ ...state, history: [] })),
			clearSyncedHistory: (ids: string[]) => {
				if (ids.length === 0) return
				const syncedIds = new Set(ids)
				set(state => ({
					...state,
					history: state.history.filter(item => !syncedIds.has(item.id))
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
