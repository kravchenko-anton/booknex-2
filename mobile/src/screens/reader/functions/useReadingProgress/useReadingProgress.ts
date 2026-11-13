import { useTypedNavigation } from '@/hooks'
import type { WebviewMessageType } from '@/screens/reader/functions/useReaderMessage'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { getTimeDate } from '@/shared/utils'
import { useIsFocused } from '@react-navigation/native'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AppState, type AppStateStatus } from 'react-native'

const IDLE_PAUSE_MS = 45_000
const SESSION_MAX_MS = 5 * 60 * 1000
const SCROLL_ACTIVITY_THRESHOLD_PX = 2

interface ReadingProgressProperties {
	slug: string
	readerLoading: boolean
	initialScrollPosition: number
}

export interface ReadingProgressType {
	progress: number
	chapter: {
		link: string
		title: string
		progress: number
	}
}

const newSessionKey = (slug: string) => `${slug}-${Date.now()}-${Math.random()}`

export const useReadingProgress = ({
	readerLoading,
	slug,
	initialScrollPosition
}: ReadingProgressProperties) => {
	const [readingSessionKey, setReadingSessionKey] = useState(() =>
		newSessionKey(slug)
	)
	const { addListener } = useTypedNavigation()
	const isScreenFocused = useIsFocused()
	const updateStartFromReadingScreen = useReadingProgressStore(
		state => state.updateStartFromReadingScreen
	)
	const newProgress = useReadingProgressStore(state => state.newProgress)

	const [scrollPosition, setScrollPosition] = useState(
		initialScrollPosition || 0
	)
	const [readingProgress, setReadingProgress] = useState<ReadingProgressType>({
		progress: 0,
		chapter: {
			title: '',
			link: '',
			progress: 0
		}
	})

	const sessionKeyRef = useRef(readingSessionKey)
	const activeMsRef = useRef(0)
	const segmentStartedAtRef = useRef<number | null>(null)
	const lastActivityAtRef = useRef(getTimeDate().getTime())
	const lastProgressValueRef = useRef<number | null>(null)
	const lastScrollTopRef = useRef<number | null>(null)
	const lastPayloadRef = useRef<Pick<
		WebviewMessageType['payload'],
		'chapter' | 'progress' | 'scrollTop'
	> | null>(null)
	const isPausedRef = useRef(true)
	const isFocusedRef = useRef(isScreenFocused)
	const readerLoadingRef = useRef(readerLoading)
	const isRemovingRef = useRef(false)
	const hasBaselineRef = useRef(false)
	const hasStartedSessionRef = useRef(false)
	const startProgressRef = useRef(0)
	const sessionStartDateRef = useRef(getTimeDate())
	const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

	sessionKeyRef.current = readingSessionKey
	isFocusedRef.current = isScreenFocused
	readerLoadingRef.current = readerLoading

	const clearIdleTimer = useCallback(() => {
		if (idleTimerRef.current) {
			clearTimeout(idleTimerRef.current)
			idleTimerRef.current = null
		}
	}, [])

	const getClampedSegmentEnd = (atNow: number) =>
		Math.min(atNow, lastActivityAtRef.current + IDLE_PAUSE_MS)

	const getActiveMs = useCallback((atNow = getTimeDate().getTime()) => {
		if (isPausedRef.current || segmentStartedAtRef.current == null) {
			return activeMsRef.current
		}
		const effectiveEnd = getClampedSegmentEnd(atNow)
		return (
			activeMsRef.current + Math.max(0, effectiveEnd - segmentStartedAtRef.current)
		)
	}, [])

	const persistProgress = useCallback(
		(
			payload: Pick<
				WebviewMessageType['payload'],
				'chapter' | 'progress' | 'scrollTop'
			>,
			activeMs: number,
			sessionId: string,
			startFromReadingScreen = !isRemovingRef.current && isFocusedRef.current
		) => {
			newProgress({
				startFromReadingScreen,
				id: sessionId,
				bookSlug: slug,
				startProgress: startProgressRef.current,
				endProgress: payload.progress,
				progressDelta: payload.progress - startProgressRef.current,
				scrollPosition: payload.scrollTop,
				endDate: getTimeDate() as unknown as string,
				startDate: sessionStartDateRef.current as unknown as string,
				readingTimeMs: Math.max(0, Math.round(activeMs))
			})
		},
		[newProgress, slug]
	)

	const beginNewSession = useCallback(
		(carryStartProgress: number, atNow: number, keepPaused: boolean) => {
			const nextKey = newSessionKey(slug)
			setReadingSessionKey(nextKey)
			sessionKeyRef.current = nextKey
			activeMsRef.current = 0
			sessionStartDateRef.current = new Date(atNow)
			startProgressRef.current = carryStartProgress
			lastActivityAtRef.current = atNow
			hasBaselineRef.current = true
			hasStartedSessionRef.current = !keepPaused
			if (keepPaused) {
				segmentStartedAtRef.current = null
				isPausedRef.current = true
			} else {
				segmentStartedAtRef.current = atNow
				isPausedRef.current = false
			}
		},
		[slug]
	)

	const pauseTimer = useCallback(
		(
			atNow = getTimeDate().getTime(),
			options?: { persist?: boolean; startFromReadingScreen?: boolean }
		) => {
			clearIdleTimer()
			if (!isPausedRef.current) {
				activeMsRef.current = getActiveMs(atNow)
				segmentStartedAtRef.current = null
				isPausedRef.current = true
			}
			if (
				options?.persist &&
				hasBaselineRef.current &&
				lastPayloadRef.current &&
				activeMsRef.current > 0
			) {
				const capped = Math.min(activeMsRef.current, SESSION_MAX_MS)
				persistProgress(
					lastPayloadRef.current,
					capped,
					sessionKeyRef.current,
					options.startFromReadingScreen
				)
			}
		},
		[clearIdleTimer, getActiveMs, persistProgress]
	)

	const scheduleIdlePause = useCallback(() => {
		clearIdleTimer()
		if (
			isPausedRef.current ||
			readerLoadingRef.current ||
			!isFocusedRef.current ||
			AppState.currentState !== 'active'
		) {
			return
		}
		idleTimerRef.current = setTimeout(() => {
			const cutoff = lastActivityAtRef.current + IDLE_PAUSE_MS
			pauseTimer(cutoff, { persist: true })
		}, IDLE_PAUSE_MS)
	}, [clearIdleTimer, pauseTimer])

	const resumeTimer = useCallback(
		(atNow = getTimeDate().getTime()) => {
			if (
				readerLoadingRef.current ||
				!isFocusedRef.current ||
				isRemovingRef.current ||
				AppState.currentState !== 'active'
			) {
				return
			}
			if (!hasStartedSessionRef.current) {
				hasStartedSessionRef.current = true
				sessionStartDateRef.current = new Date(atNow)
			}
			if (!isPausedRef.current) {
				scheduleIdlePause()
				return
			}
			segmentStartedAtRef.current = atNow
			lastActivityAtRef.current = atNow
			isPausedRef.current = false
			scheduleIdlePause()
		},
		[scheduleIdlePause]
	)

	const markReadingActivity = useCallback(
		(atNow = getTimeDate().getTime()) => {
			if (
				readerLoadingRef.current ||
				!isFocusedRef.current ||
				isRemovingRef.current ||
				AppState.currentState !== 'active'
			) {
				return
			}
			// If JS timers were suspended past the idle limit without AppState firing,
			// freeze the old segment at the idle cutoff before starting a new active span.
			if (
				!isPausedRef.current &&
				atNow - lastActivityAtRef.current >= IDLE_PAUSE_MS
			) {
				pauseTimer(lastActivityAtRef.current + IDLE_PAUSE_MS, { persist: true })
			}
			lastActivityAtRef.current = atNow
			if (isPausedRef.current) {
				resumeTimer(atNow)
			} else {
				scheduleIdlePause()
			}
		},
		[pauseTimer, resumeTimer, scheduleIdlePause]
	)

	useEffect(() => {
		if (!readerLoading && isScreenFocused && AppState.currentState === 'active') {
			resumeTimer(getTimeDate().getTime())
		} else {
			pauseTimer(getTimeDate().getTime(), {
				persist: true,
				startFromReadingScreen: isFocusedRef.current && !isRemovingRef.current
			})
		}
	}, [isScreenFocused, pauseTimer, readerLoading, resumeTimer])

	useEffect(() => {
		const onAppState = (nextAppState: AppStateStatus) => {
			const now = getTimeDate().getTime()
			if (nextAppState === 'active') {
				resumeTimer(now)
				return
			}
			if (nextAppState === 'background' || nextAppState === 'inactive') {
				pauseTimer(now, { persist: true, startFromReadingScreen: true })
			}
		}

		const appStateListener = AppState.addEventListener('change', onAppState)

		const beforeLeave = addListener('beforeRemove', () => {
			isRemovingRef.current = true
			pauseTimer(getTimeDate().getTime(), {
				persist: true,
				startFromReadingScreen: false
			})
			updateStartFromReadingScreen({
				id: sessionKeyRef.current,
				startFromReadingScreen: false
			})
		})

		return () => {
			clearIdleTimer()
			pauseTimer(getTimeDate().getTime(), {
				persist: true,
				startFromReadingScreen: false
			})
			beforeLeave()
			appStateListener.remove()
		}
	}, [addListener, clearIdleTimer, pauseTimer, resumeTimer, updateStartFromReadingScreen])

	const clearProgress = () => {
		setScrollPosition(0)
		setReadingProgress({
			progress: 0,
			chapter: {
				title: '',
				link: '',
				progress: 0
			}
		})
	}

	const updateReadingProgress = (
		payload: Pick<
			WebviewMessageType['payload'],
			'chapter' | 'progress' | 'scrollTop'
		>
	) => {
		const safeProgress = Number.isFinite(payload.progress)
			? Math.min(100, Math.max(0, payload.progress))
			: 0
		const safeScrollTop = Math.max(0, Number(payload.scrollTop) || 0)
		const nextPayload = {
			...payload,
			progress: safeProgress,
			scrollTop: safeScrollTop
		}
		lastPayloadRef.current = nextPayload

		setReadingProgress({
			progress: safeProgress,
			chapter: {
				title: payload.chapter.chapterTitle,
				link: payload.chapter.chapterLink,
				progress: Number.isFinite(payload.chapter.chapterProgress)
					? Math.min(100, Math.max(0, payload.chapter.chapterProgress))
					: 0
			}
		})
		setScrollPosition(safeScrollTop)

		const now = getTimeDate().getTime()

		if (!hasBaselineRef.current) {
			hasBaselineRef.current = true
			startProgressRef.current = safeProgress
			lastProgressValueRef.current = safeProgress
			lastScrollTopRef.current = safeScrollTop
			if (!readerLoadingRef.current && isFocusedRef.current) {
				lastActivityAtRef.current = now
				if (isPausedRef.current && AppState.currentState === 'active') {
					resumeTimer(now)
				} else {
					scheduleIdlePause()
				}
			}
			return
		}

		const progressChanged =
			lastProgressValueRef.current == null ||
			lastProgressValueRef.current !== safeProgress
		const scrollMoved =
			lastScrollTopRef.current == null ||
			Math.abs(safeScrollTop - lastScrollTopRef.current) >
				SCROLL_ACTIVITY_THRESHOLD_PX

		if (progressChanged || scrollMoved) {
			lastProgressValueRef.current = safeProgress
			lastScrollTopRef.current = safeScrollTop
			markReadingActivity(now)
		} else if (
			!isPausedRef.current &&
			now - lastActivityAtRef.current >= IDLE_PAUSE_MS
		) {
			pauseTimer(lastActivityAtRef.current + IDLE_PAUSE_MS, { persist: true })
		}

		const activeMs = getActiveMs(now)

		if (activeMs >= SESSION_MAX_MS) {
			persistProgress(nextPayload, SESSION_MAX_MS, sessionKeyRef.current)
			beginNewSession(
				safeProgress,
				now,
				isPausedRef.current ||
					readerLoadingRef.current ||
					!isFocusedRef.current ||
					AppState.currentState !== 'active'
			)
			if (!isPausedRef.current) {
				scheduleIdlePause()
			}
			return
		}

		if (activeMs > 0 || progressChanged) {
			persistProgress(nextPayload, activeMs, sessionKeyRef.current)
		}
	}

	const getLiveSessionMs = useCallback(
		() => getActiveMs(getTimeDate().getTime()),
		[getActiveMs]
	)

	return {
		scrollPosition,
		readingProgress,
		updateReadingProgress,
		clearProgress,
		markReadingActivity,
		sessionId: readingSessionKey,
		getLiveSessionMs
	}
}
