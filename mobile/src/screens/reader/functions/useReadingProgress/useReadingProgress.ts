import { useTypedNavigation } from '@/hooks'
import type { FocusStatus } from '@/screens/reader/functions/focus-store'
import type { WebviewMessageType } from '@/screens/reader/functions/useReaderMessage'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { getTimeDate } from '@/shared/utils'
import { trackEvent } from '@/utils/posthog'
import { useIsFocused } from '@react-navigation/native'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AppState, type AppStateStatus } from 'react-native'

const IDLE_PAUSE_MS = 45_000
const SESSION_MAX_MS = 5 * 60 * 1000
const SCROLL_ACTIVITY_THRESHOLD_PX = 2
const PERIODIC_PERSIST_INTERVAL_MS = 5_000
const READING_MILESTONES = [10, 25, 50, 75, 90, 98] as const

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

	const [focusStatus, setFocusStatus] = useState<FocusStatus>('idle')
	const [liveFocusMs, setLiveFocusMs] = useState(0)
	const [liveTotalMs, setLiveTotalMs] = useState(0)

	const sessionKeyRef = useRef(readingSessionKey)
	const activeMsRef = useRef(0)
	const segmentStartedAtRef = useRef<number | null>(null)
	const lastActivityAtRef = useRef(getTimeDate().getTime())

	const focusStatusRef = useRef<FocusStatus>('idle')
	const chunkFocusMsRef = useRef(0)
	const focusSegmentStartedAtRef = useRef<number | null>(null)
	const visitCompletedFocusMsRef = useRef(0)
	const visitCompletedTotalMsRef = useRef(0)
	const lastPeriodicPersistAtRef = useRef(0)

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
	const milestonesHitRef = useRef<Set<number>>(new Set())

	useEffect(() => {
		milestonesHitRef.current.clear()
	}, [slug])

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

	const getChunkFocusMs = useCallback((atNow = getTimeDate().getTime()) => {
		if (
			focusStatusRef.current !== 'running' ||
			focusSegmentStartedAtRef.current == null
		) {
			return chunkFocusMsRef.current
		}
		return (
			chunkFocusMsRef.current +
			Math.max(0, atNow - focusSegmentStartedAtRef.current)
		)
	}, [])

	const getChunkTotalMs = useCallback(
		(atNow = getTimeDate().getTime()) =>
			Math.max(getActiveMs(atNow), getChunkFocusMs(atNow)),
		[getActiveMs, getChunkFocusMs]
	)

	const getVisitFocusMs = useCallback(
		(atNow = getTimeDate().getTime()) =>
			visitCompletedFocusMsRef.current + getChunkFocusMs(atNow),
		[getChunkFocusMs]
	)

	const getVisitTotalMs = useCallback(
		(atNow = getTimeDate().getTime()) =>
			Math.max(
				visitCompletedTotalMsRef.current + getChunkTotalMs(atNow),
				getVisitFocusMs(atNow)
			),
		[getChunkTotalMs, getVisitFocusMs]
	)

	const persistProgress = useCallback(
		(
			payload: Pick<
				WebviewMessageType['payload'],
				'chapter' | 'progress' | 'scrollTop'
			>,
			focusMs: number,
			totalMs: number,
			sessionId: string,
			startFromReadingScreen = !isRemovingRef.current && isFocusedRef.current
		) => {
			const safeFocus = Math.max(0, Math.round(focusMs))
			const safeTotal = Math.max(safeFocus, Math.round(totalMs))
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
				readingTimeMs: safeFocus,
				focusTimeMs: safeFocus,
				totalTimeMs: safeTotal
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
			chunkFocusMsRef.current = 0
			focusSegmentStartedAtRef.current =
				focusStatusRef.current === 'running' && !keepPaused ? atNow : null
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
			const chunkFocus = getChunkFocusMs(atNow)
			const chunkTotal = Math.max(activeMsRef.current, chunkFocus)
			if (
				options?.persist &&
				hasBaselineRef.current &&
				lastPayloadRef.current &&
				chunkTotal > 0
			) {
				const cappedFocus = Math.min(chunkFocus, SESSION_MAX_MS)
				const cappedTotal = Math.min(
					Math.max(chunkTotal, cappedFocus),
					SESSION_MAX_MS
				)
				persistProgress(
					lastPayloadRef.current,
					cappedFocus,
					cappedTotal,
					sessionKeyRef.current,
					options.startFromReadingScreen
				)
			}
		},
		[clearIdleTimer, getActiveMs, getChunkFocusMs, persistProgress]
	)

	const pauseFocus = useCallback(
		(
			nextStatus: Exclude<FocusStatus, 'running'> = 'paused',
			options?: {
				persist?: boolean
				startFromReadingScreen?: boolean
				at?: number
			}
		) => {
			const atNow = options?.at ?? getTimeDate().getTime()
			if (
				focusStatusRef.current === 'running' &&
				focusSegmentStartedAtRef.current != null
			) {
				chunkFocusMsRef.current += Math.max(
					0,
					atNow - focusSegmentStartedAtRef.current
				)
				focusSegmentStartedAtRef.current = null
			}
			if (focusStatusRef.current !== nextStatus) {
				focusStatusRef.current = nextStatus
				setFocusStatus(nextStatus)
			}
			setLiveFocusMs(getVisitFocusMs(atNow))
			setLiveTotalMs(getVisitTotalMs(atNow))

			if (
				options?.persist &&
				hasBaselineRef.current &&
				lastPayloadRef.current &&
				getChunkTotalMs(atNow) > 0
			) {
				const cappedFocus = Math.min(chunkFocusMsRef.current, SESSION_MAX_MS)
				const cappedTotal = Math.min(
					Math.max(getChunkTotalMs(atNow), cappedFocus),
					SESSION_MAX_MS
				)
				persistProgress(
					lastPayloadRef.current,
					cappedFocus,
					cappedTotal,
					sessionKeyRef.current,
					options.startFromReadingScreen
				)
			}
		},
		[getChunkTotalMs, getVisitFocusMs, getVisitTotalMs, persistProgress]
	)

	const scheduleIdlePause = useCallback(() => {
		clearIdleTimer()
		if (
			readerLoadingRef.current ||
			!isFocusedRef.current ||
			AppState.currentState !== 'active' ||
			(isPausedRef.current && focusStatusRef.current !== 'running')
		) {
			return
		}
		idleTimerRef.current = setTimeout(() => {
			const stoppedAt = lastActivityAtRef.current
			if (focusStatusRef.current === 'running') {
				pauseFocus('paused', { persist: true, at: stoppedAt })
				pauseTimer(stoppedAt, { persist: true })
				return
			}
			pauseTimer(stoppedAt + IDLE_PAUSE_MS, { persist: true })
		}, IDLE_PAUSE_MS)
	}, [clearIdleTimer, pauseFocus, pauseTimer])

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

	const startFocus = useCallback(() => {
		if (
			readerLoadingRef.current ||
			!isFocusedRef.current ||
			isRemovingRef.current ||
			AppState.currentState !== 'active'
		) {
			return false
		}
		if (focusStatusRef.current === 'running') {
			return true
		}
		const atNow = getTimeDate().getTime()
		lastActivityAtRef.current = atNow
		resumeTimer(atNow)
		focusSegmentStartedAtRef.current = atNow
		focusStatusRef.current = 'running'
		setFocusStatus('running')
		setLiveFocusMs(getVisitFocusMs(atNow))
		setLiveTotalMs(getVisitTotalMs(atNow))
		return true
	}, [getVisitFocusMs, getVisitTotalMs, resumeTimer])

	const toggleFocus = useCallback(() => {
		if (focusStatusRef.current === 'running') {
			pauseFocus('paused', { persist: true })
			return false
		}
		return startFocus()
	}, [pauseFocus, startFocus])

	const rolloverIfNeeded = useCallback(
		(
			payload: Pick<
				WebviewMessageType['payload'],
				'chapter' | 'progress' | 'scrollTop'
			>,
			atNow: number
		) => {
			const chunkFocus = getChunkFocusMs(atNow)
			const chunkTotal = getChunkTotalMs(atNow)
			if (chunkFocus < SESSION_MAX_MS && chunkTotal < SESSION_MAX_MS) {
				return false
			}
			const finalFocus = Math.min(SESSION_MAX_MS, Math.round(chunkFocus))
			const finalTotal = Math.min(
				SESSION_MAX_MS,
				Math.max(finalFocus, Math.round(chunkTotal))
			)
			persistProgress(payload, finalFocus, finalTotal, sessionKeyRef.current)
			visitCompletedFocusMsRef.current += finalFocus
			visitCompletedTotalMsRef.current += finalTotal

			const shouldKeepPaused =
				(isPausedRef.current && focusStatusRef.current !== 'running') ||
				readerLoadingRef.current ||
				!isFocusedRef.current ||
				AppState.currentState !== 'active'
			beginNewSession(payload.progress, atNow, shouldKeepPaused)
			if (!isPausedRef.current) {
				scheduleIdlePause()
			}
			return true
		},
		[
			beginNewSession,
			getChunkFocusMs,
			getChunkTotalMs,
			persistProgress,
			scheduleIdlePause
		]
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
			// freeze the old segment before starting a new active span.
			// Focus stops at the last movement, so the idle gap is not counted.
			if (
				!isPausedRef.current &&
				atNow - lastActivityAtRef.current >= IDLE_PAUSE_MS
			) {
				const stoppedAt = lastActivityAtRef.current
				if (focusStatusRef.current === 'running') {
					pauseFocus('paused', { persist: true, at: stoppedAt })
					pauseTimer(stoppedAt, { persist: true })
				} else {
					pauseTimer(stoppedAt + IDLE_PAUSE_MS, { persist: true })
				}
			}
			lastActivityAtRef.current = atNow
			if (isPausedRef.current) {
				resumeTimer(atNow)
			} else {
				scheduleIdlePause()
			}
		},
		[pauseFocus, pauseTimer, resumeTimer, scheduleIdlePause]
	)

	useEffect(() => {
		if (!readerLoading && isScreenFocused && AppState.currentState === 'active') {
			resumeTimer(getTimeDate().getTime())
		} else {
			pauseFocus('paused', {
				persist: false,
				startFromReadingScreen: isFocusedRef.current && !isRemovingRef.current
			})
			pauseTimer(getTimeDate().getTime(), {
				persist: true,
				startFromReadingScreen: isFocusedRef.current && !isRemovingRef.current
			})
		}
	}, [isScreenFocused, pauseFocus, pauseTimer, readerLoading, resumeTimer])

	useEffect(() => {
		if (readerLoading || !isScreenFocused) {
			return
		}
		const interval = setInterval(() => {
			if (
				readerLoadingRef.current ||
				!isFocusedRef.current ||
				isRemovingRef.current ||
				AppState.currentState !== 'active'
			) {
				return
			}
			const now = getTimeDate().getTime()
			if (
				focusStatusRef.current === 'running' &&
				now - lastActivityAtRef.current >= IDLE_PAUSE_MS
			) {
				const stoppedAt = lastActivityAtRef.current
				pauseFocus('paused', { persist: true, at: stoppedAt })
				pauseTimer(stoppedAt, { persist: true })
			}

			setLiveFocusMs(getVisitFocusMs(now))
			setLiveTotalMs(getVisitTotalMs(now))

			if (
				hasBaselineRef.current &&
				lastPayloadRef.current &&
				now - lastPeriodicPersistAtRef.current >= PERIODIC_PERSIST_INTERVAL_MS
			) {
				lastPeriodicPersistAtRef.current = now
				const rolled = rolloverIfNeeded(lastPayloadRef.current, now)
				if (!rolled) {
					const chunkFocus = getChunkFocusMs(now)
					const chunkTotal = getChunkTotalMs(now)
					if (chunkTotal > 0 || chunkFocus > 0) {
						persistProgress(
							lastPayloadRef.current,
							chunkFocus,
							chunkTotal,
							sessionKeyRef.current
						)
					}
				}
			}
		}, 1000)

		return () => clearInterval(interval)
	}, [
		getChunkFocusMs,
		getChunkTotalMs,
		getVisitFocusMs,
		getVisitTotalMs,
		isScreenFocused,
		pauseFocus,
		pauseTimer,
		persistProgress,
		readerLoading,
		rolloverIfNeeded
	])

	useEffect(() => {
		const onAppState = (nextAppState: AppStateStatus) => {
			const now = getTimeDate().getTime()
			if (nextAppState === 'active') {
				resumeTimer(now)
				return
			}
			if (nextAppState === 'background' || nextAppState === 'inactive') {
				pauseFocus('paused', { persist: false, startFromReadingScreen: true })
				pauseTimer(now, { persist: true, startFromReadingScreen: true })
			}
		}

		const appStateListener = AppState.addEventListener('change', onAppState)

		const beforeLeave = addListener('beforeRemove', () => {
			isRemovingRef.current = true
			pauseFocus('paused', { persist: false, startFromReadingScreen: false })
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
			pauseFocus('paused', { persist: false, startFromReadingScreen: false })
			pauseTimer(getTimeDate().getTime(), {
				persist: true,
				startFromReadingScreen: false
			})
			beforeLeave()
			appStateListener.remove()
		}
	}, [
		addListener,
		clearIdleTimer,
		pauseFocus,
		pauseTimer,
		resumeTimer,
		updateStartFromReadingScreen
	])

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
			milestonesHitRef.current = new Set(
				READING_MILESTONES.filter(milestone => milestone <= safeProgress)
			)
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
			const stoppedAt = lastActivityAtRef.current
			if (focusStatusRef.current === 'running') {
				pauseFocus('paused', { persist: true, at: stoppedAt })
				pauseTimer(stoppedAt, { persist: true })
			} else {
				pauseTimer(stoppedAt + IDLE_PAUSE_MS, { persist: true })
			}
		}

		if (progressChanged) {
			for (const milestone of READING_MILESTONES) {
				if (safeProgress >= milestone && !milestonesHitRef.current.has(milestone)) {
					milestonesHitRef.current.add(milestone)
					trackEvent('reading_progress_milestone', {
						book_slug: slug,
						milestone_percent: milestone,
						progress_percent: Number(safeProgress.toFixed(1)),
						chapter_title: payload.chapter.chapterTitle
					})
				}
			}
		}

		setLiveFocusMs(getVisitFocusMs(now))
		setLiveTotalMs(getVisitTotalMs(now))

		if (rolloverIfNeeded(nextPayload, now)) {
			lastPeriodicPersistAtRef.current = now
			return
		}

		const chunkFocus = getChunkFocusMs(now)
		const chunkTotal = getChunkTotalMs(now)

		if (scrollMoved || progressChanged || chunkFocus > 0 || chunkTotal > 0) {
			lastPeriodicPersistAtRef.current = now
			persistProgress(nextPayload, chunkFocus, chunkTotal, sessionKeyRef.current)
		}
	}

	const getLiveSessionMs = useCallback(
		() => getChunkFocusMs(getTimeDate().getTime()),
		[getChunkFocusMs]
	)

	const getLiveVisitMs = useCallback(() => {
		const now = getTimeDate().getTime()
		return {
			focusMs: getVisitFocusMs(now),
			totalMs: getVisitTotalMs(now)
		}
	}, [getVisitFocusMs, getVisitTotalMs])

	return {
		scrollPosition,
		readingProgress,
		updateReadingProgress,
		clearProgress,
		markReadingActivity,
		sessionId: readingSessionKey,
		getLiveSessionMs,
		getLiveVisitMs,
		focusStatus,
		startFocus,
		pauseFocus,
		toggleFocus,
		liveFocusMs,
		liveTotalMs
	}
}
