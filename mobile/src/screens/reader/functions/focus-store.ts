import { zustandStorage } from '@/utils/mmkv-wrapper'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const FOCUS_SPEED_MIN = 0.5
export const FOCUS_SPEED_MAX = 3.0
export const FOCUS_SPEED_STEP = 0.25
export const FOCUS_SPEED_DEFAULT = 1.0
export const FOCUS_SPEED_PRESETS = [0.75, 1.0, 1.25, 1.5, 2.0] as const

export const BASE_READING_WPM = 215

export type FocusStatus = 'idle' | 'running' | 'paused'

export const clampScrollSpeed = (speed: number): number => {
	if (!Number.isFinite(speed)) return FOCUS_SPEED_DEFAULT
	const clamped = Math.min(FOCUS_SPEED_MAX, Math.max(FOCUS_SPEED_MIN, speed))
	return Math.round(clamped * 100) / 100
}

export const estimateFocusWpm = (speed: number): number =>
	Math.round(BASE_READING_WPM * clampScrollSpeed(speed))

export interface AutoScrollCalibrationInput {
	speed: number
	fontSize: number
	lineHeight: number
	padding: number
	viewportWidth: number
}

/**
 * Calibrates vertical scroll speed in CSS pixels/second so reading speed
 * stays proportional to WPM across different font sizes, line heights, and margins.
 */
export const calculateAutoScrollPxPerSec = ({
	speed,
	fontSize,
	lineHeight,
	padding,
	viewportWidth
}: AutoScrollCalibrationInput): number => {
	const safeSpeed = clampScrollSpeed(speed)
	const safeFontSize = Math.max(10, Math.min(34, fontSize || 20))
	const safeLineHeight = Math.max(1.1, Math.min(2.4, lineHeight || 1.3))
	const contentWidth = Math.max(180, (viewportWidth || 390) - padding * 2)

	const avgCharsPerLine = Math.max(18, contentWidth / (safeFontSize * 0.48))
	const avgWordsPerLine = avgCharsPerLine / 6.1
	const targetWordsPerSec = (BASE_READING_WPM * safeSpeed) / 60
	const linesPerSec = targetWordsPerSec / avgWordsPerLine
	const pxPerSec = linesPerSec * (safeFontSize * safeLineHeight)

	return Math.round(Math.min(240, Math.max(4, pxPerSec)) * 100) / 100
}

export const formatFocusDuration = (ms: number): string => {
	const totalSeconds = Math.max(0, Math.floor(ms / 1000))
	const hours = Math.floor(totalSeconds / 3600)
	const minutes = Math.floor((totalSeconds % 3600) / 60)
	const seconds = totalSeconds % 60
	const pad = (value: number) => String(value).padStart(2, '0')
	if (hours > 0) {
		return `${hours}:${pad(minutes)}:${pad(seconds)}`
	}
	return `${pad(minutes)}:${pad(seconds)}`
}

export const formatCompactFocusTime = (ms: number): string => {
	const safeMs = Math.max(0, Math.round(ms))
	if (safeMs === 0) return '0m'
	const totalSeconds = Math.floor(safeMs / 1000)
	if (totalSeconds < 60) return `${totalSeconds}s`
	const totalMinutes = Math.round(safeMs / 60_000)
	if (totalMinutes < 60) return `${totalMinutes}m`
	const hours = Math.floor(totalMinutes / 60)
	const mins = totalMinutes % 60
	return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

export const formatSpeedLabel = (speed: number): string => {
	const safe = clampScrollSpeed(speed)
	const text = Number.isInteger(safe) ? `${safe}.0` : String(safe)
	return `${text}x`
}

interface FocusStoreState {
	scrollSpeed: number
}

interface FocusStoreActions {
	setScrollSpeed: (speed: number) => void
	stepScrollSpeed: (delta: number) => void
	resetScrollSpeed: () => void
}

import {
	registerSuperProperties,
	syncPersonProperties,
	trackEvent
} from '@/utils/posthog'

export const useFocusStore = create<FocusStoreState & FocusStoreActions>()(
	persist(
		(set, get) => ({
			scrollSpeed: FOCUS_SPEED_DEFAULT,
			setScrollSpeed: speed => {
				const previous = get().scrollSpeed
				const next = clampScrollSpeed(speed)
				set({ scrollSpeed: next })
				registerSuperProperties({ focus_scroll_speed: next })
				syncPersonProperties({ focus_scroll_speed: next })
				if (next !== previous) {
					trackEvent('focus_speed_changed', {
						scroll_speed: next,
						previous_scroll_speed: previous,
						estimated_wpm: estimateFocusWpm(next)
					})
				}
			},
			stepScrollSpeed: delta => {
				const previous = get().scrollSpeed
				const next = clampScrollSpeed(previous + delta)
				set({ scrollSpeed: next })
				registerSuperProperties({ focus_scroll_speed: next })
				syncPersonProperties({ focus_scroll_speed: next })
				if (next !== previous) {
					trackEvent('focus_speed_changed', {
						scroll_speed: next,
						previous_scroll_speed: previous,
						estimated_wpm: estimateFocusWpm(next)
					})
				}
			},
			resetScrollSpeed: () => {
				const previous = get().scrollSpeed
				set({ scrollSpeed: FOCUS_SPEED_DEFAULT })
				registerSuperProperties({ focus_scroll_speed: FOCUS_SPEED_DEFAULT })
				syncPersonProperties({ focus_scroll_speed: FOCUS_SPEED_DEFAULT })
				if (previous !== FOCUS_SPEED_DEFAULT) {
					trackEvent('focus_speed_changed', {
						scroll_speed: FOCUS_SPEED_DEFAULT,
						previous_scroll_speed: previous,
						estimated_wpm: estimateFocusWpm(FOCUS_SPEED_DEFAULT)
					})
				}
			}
		}),
		{
			name: 'reader-focus-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)
