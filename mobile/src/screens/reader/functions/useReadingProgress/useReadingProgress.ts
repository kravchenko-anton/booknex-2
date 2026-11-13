import { useTypedNavigation } from '@/hooks'
import type { WebviewMessageType } from '@/screens/reader/functions/useReaderMessage'
import { useReadingProgressStore } from '@/screens/reader/functions/useReadingProgress/progress-store'
import { getTimeDate } from '@/shared/utils'
import { useEffect, useRef, useState } from 'react'
import { AppState, type AppStateStatus } from 'react-native'

const IDLE_PAUSE_MS = 60_000
const SESSION_MAX_MS = 5 * 60 * 1000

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
	const segmentStartedAtRef = useRef<number | null>(getTimeDate().getTime())
	const lastProgressChangeAtRef = useRef(getTimeDate().getTime())
	const lastProgressValueRef = useRef<number | null>(null)
	const isPausedRef = useRef(false)
	const hasBaselineRef = useRef(false)
	const startProgressRef = useRef(0)
	const sessionStartDateRef = useRef(getTimeDate())

	sessionKeyRef.current = readingSessionKey

	const getActiveMs = () => {
		if (isPausedRef.current || segmentStartedAtRef.current == null) {
			return activeMsRef.current
		}
		return (
			activeMsRef.current +
			(getTimeDate().getTime() - segmentStartedAtRef.current)
		)
	}

	const pauseTimer = () => {
		if (isPausedRef.current) return
		activeMsRef.current = getActiveMs()
		segmentStartedAtRef.current = null
		isPausedRef.current = true
	}

	const resumeTimer = () => {
		if (!isPausedRef.current) return
		segmentStartedAtRef.current = getTimeDate().getTime()
		isPausedRef.current = false
		lastProgressChangeAtRef.current = getTimeDate().getTime()
	}

	const persistProgress = (
		payload: Pick<
			WebviewMessageType['payload'],
			'chapter' | 'progress' | 'scrollTop'
		>,
		activeMs: number,
		sessionId: string
	) => {
		newProgress({
			startFromReadingScreen: true,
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
	}

	const beginNewSession = (carryStartProgress: number) => {
		const nextKey = newSessionKey(slug)
		setReadingSessionKey(nextKey)
		sessionKeyRef.current = nextKey
		activeMsRef.current = 0
		segmentStartedAtRef.current = getTimeDate().getTime()
		isPausedRef.current = false
		lastProgressChangeAtRef.current = getTimeDate().getTime()
		sessionStartDateRef.current = getTimeDate()
		startProgressRef.current = carryStartProgress
		hasBaselineRef.current = true
	}

	useEffect(() => {
		if (readerLoading) return

		const onAppState = (nextAppState: AppStateStatus) => {
			if (nextAppState === 'active') {
				resumeTimer()
				return
			}
			if (nextAppState === 'background' || nextAppState === 'inactive') {
				pauseTimer()
			}
		}

		const listener = AppState.addEventListener('change', onAppState)

		const beforeLeave = addListener('beforeRemove', () => {
			pauseTimer()
			updateStartFromReadingScreen({
				id: sessionKeyRef.current,
				startFromReadingScreen: false
			})
		})

		return () => {
			beforeLeave()
			listener.remove()
		}
	}, [addListener, readerLoading, updateStartFromReadingScreen])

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
		if (!hasBaselineRef.current) {
			hasBaselineRef.current = true
			startProgressRef.current = payload.progress
			lastProgressValueRef.current = payload.progress
			lastProgressChangeAtRef.current = getTimeDate().getTime()
			return
		}

		const now = getTimeDate().getTime()
		const progressChanged =
			lastProgressValueRef.current == null ||
			lastProgressValueRef.current !== payload.progress

		if (progressChanged) {
			lastProgressValueRef.current = payload.progress
			lastProgressChangeAtRef.current = now
			if (isPausedRef.current) resumeTimer()
		} else if (
			!isPausedRef.current &&
			now - lastProgressChangeAtRef.current >= IDLE_PAUSE_MS
		) {
			pauseTimer()
		}

		let activeMs = getActiveMs()

		if (activeMs >= SESSION_MAX_MS) {
			persistProgress(payload, Math.min(activeMs, SESSION_MAX_MS), sessionKeyRef.current)
			beginNewSession(payload.progress)
			activeMs = 0
		}

		setReadingProgress({
			progress: payload.progress,
			chapter: {
				title: payload.chapter.chapterTitle,
				link: payload.chapter.chapterLink,
				progress: payload.chapter.chapterProgress
			}
		})

		setScrollPosition(payload.scrollTop)

		if (activeMs > 0 || progressChanged) {
			persistProgress(payload, getActiveMs(), sessionKeyRef.current)
		}
	}

	return {
		scrollPosition,
		readingProgress,
		updateReadingProgress,
		clearProgress
	}
}
