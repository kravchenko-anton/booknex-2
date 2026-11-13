import { useTypedNavigation } from '@/hooks'
import { useCustomizationStore } from '@/screens/reader/components/reader-customization/customization-store'
import {
	calculateAutoScrollPxPerSec,
	FOCUS_SPEED_STEP,
	useFocusStore
} from '@/screens/reader/functions/focus-store'
import { confirmReaderLinkPress } from '@/screens/reader/functions/handle-reader-link'
import { injectReaderJavaScript } from '@/screens/reader/functions/inject-javascript'
import {
	loadEbookBySlug,
	revalidateEbookIfChanged
} from '@/screens/reader/functions/load-ebook'
import { useFinishBook } from '@/screens/reader/functions/useFinishBook'
import { useModalReference } from '@/screens/reader/functions/useModalReference'
import { useReactions } from '@/screens/reader/functions/useReactions'
import { useReaderMessage } from '@/screens/reader/functions/useReaderMessage'
import { useReadingProgress } from '@/screens/reader/functions/useReadingProgress/useReadingProgress'
import {
	getStyleTag,
	injectStyle
} from '@/screens/reader/injections/styles-injection'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { EbookOutput } from '@/shared/api-client'
import { QueryKeys } from '@/shared/utils/query-keys'
import type { TranslateRequest } from '@/screens/reader/components/translator/translator'
import {
	addAnalyticsBreadcrumb,
	syncPersonProperties,
	trackEvent
} from '@/utils/posthog'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AppState, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type WebView from 'react-native-webview'

const reactionsScript = (reactions: unknown) =>
	`if (typeof wrapReactionsInMarkTag === 'function') { wrapReactionsInMarkTag(${JSON.stringify(reactions)}); }`

const getReactionsSignature = (reactions?: { id?: string }[]) =>
	reactions?.map(reaction => reaction.id ?? '').join(',') ?? ''

const READER_LOADING_FALLBACK_MS = 4000

export const useReader = (slug: string, initialScrollPosition: number) => {
	const { setOptions } = useTypedNavigation()
	const queryClient = useQueryClient()
	const [readerLoading, setReaderLoading] = useState(true)
	const [readerHeaderVisible, setReaderHeaderVisible] = useState(false)
	const [translateRequest, setTranslateRequest] =
		useState<TranslateRequest | null>(null)
	const viewerReference = useRef<WebView>(null)
	const [activeReactionPressedId, setActiveReactionPressedId] = useState<
		string | null
	>(null)
	const { colorScheme, ...restUiProperties } = useCustomizationStore(
		state => state
	)
	const { width: viewportWidth } = useWindowDimensions()
	const scrollSpeed = useFocusStore(state => state.scrollSpeed)
	const setScrollSpeed = useFocusStore(state => state.setScrollSpeed)
	const stepScrollSpeed = useFocusStore(state => state.stepScrollSpeed)
	const { reactionBookList = [], createReaction } = useReactions(slug)

	const {
		data: ebook,
		isLoading: ebookRequestLoading,
		isRefetching: ebookRequestRefetching
	} = useQuery({
		queryKey: QueryKeys.ebook.bySlug(slug),
		queryFn: () => loadEbookBySlug(slug),
		select: (data): EbookOutput =>
			data && typeof data === 'object' && 'file' in data
				? data
				: (data as unknown as { data: EbookOutput }).data,
		enabled: !!slug,
		networkMode: 'offlineFirst',
		gcTime: 1000 * 60 * 15,
		staleTime: 1000 * 60 * 30
	})

	const {
		readingProgress,
		scrollPosition,
		updateReadingProgress,
		clearProgress,
		markReadingActivity,
		sessionId,
		getLiveSessionMs,
		getLiveVisitMs,
		focusStatus,
		startFocus,
		pauseFocus,
		toggleFocus,
		liveFocusMs,
		liveTotalMs
	} = useReadingProgress({ slug, readerLoading, initialScrollPosition })

	const openedSlugRef = useRef<string | null>(null)
	const readySlugRef = useRef<string | null>(null)
	const loadStartedAtRef = useRef(Date.now())
	const reportedFocusMsRef = useRef(0)
	const reportedTotalMsRef = useRef(0)
	const segmentStartProgressRef = useRef(0)
	const usedFocusInSegmentRef = useRef(false)
	const latestSessionSnapshotRef = useRef({
		slug,
		bookTitle: '',
		progress: 0,
		chapterTitle: '',
		themeSlug: colorScheme.slug,
		themeTitle: colorScheme.title,
		fontTitle: restUiProperties.font.title,
		fontSize: restUiProperties.fontSize,
		scrollSpeed
	})
	latestSessionSnapshotRef.current = {
		slug,
		bookTitle: ebook?.title ?? '',
		progress: readingProgress.progress,
		chapterTitle: readingProgress.chapter?.title ?? '',
		themeSlug: colorScheme.slug,
		themeTitle: colorScheme.title,
		fontTitle: restUiProperties.font.title,
		fontSize: restUiProperties.fontSize,
		scrollSpeed
	}

	const injectJavaScript = useCallback((script: string) => {
		injectReaderJavaScript(viewerReference.current, script)
	}, [])

	const { onFinish } = useFinishBook(clearProgress)
	const { openModal, modalRefs, reactionModal } = useModalReference(
		setReaderHeaderVisible,
		{
			onOpenModal: () => {
				pauseFocus('paused', { persist: true })
				injectJavaScript(`removeAllTextSelection()`)
			}
		}
	)

	const { top: topInset, bottom: bottomInset } = useSafeAreaInsets()
	const styleTag = getStyleTag({
		colorScheme,
		topInset,
		bottomInset,
		...restUiProperties
	})

	const onLinkPress = useCallback(
		({ href, text }: { href: string; text?: string }) => {
			trackEvent('reader_link_clicked', {
				book_slug: slug,
				link_type: href.startsWith('#') ? 'internal' : 'external',
				href: href.slice(0, 200)
			})
			confirmReaderLinkPress({
				href,
				text,
				onFollowInternalLink: targetId =>
					injectJavaScript(`scrollToChapter(${JSON.stringify(targetId)})`)
			})
		},
		[injectJavaScript, slug]
	)

	const { onMessage } = useReaderMessage({
		slug,
		onFinishBookPress: onFinish,
		onContentLoadEnd: () => {
			setReaderLoading(false)
			if (readySlugRef.current !== slug) {
				readySlugRef.current = slug
				const snapshot = latestSessionSnapshotRef.current
				trackEvent('reader_ready', {
					book_slug: slug,
					book_title: snapshot.bookTitle,
					load_duration_ms: Math.max(0, Date.now() - loadStartedAtRef.current),
					reader_theme: snapshot.themeSlug,
					reader_font: snapshot.fontTitle
				})
			}
		},
		onToggleChrome: () => {
			markReadingActivity()
			setReaderHeaderVisible(visible => !visible)
		},
		onScroll: updateReadingProgress,
		createReaction: data => {
			markReadingActivity()
			createReaction(data)
		},
		setActiveReactionPressed: id => {
			markReadingActivity()
			pauseFocus('paused', { persist: true })
			setActiveReactionPressedId(
				reactionBookList.find(reaction => reaction.id === id)?.id || null
			)
			reactionModal.open()
		},
		onTranslate: ({ text, targetLang }) => {
			markReadingActivity()
			pauseFocus('paused', { persist: true })
			setTranslateRequest({ id: Date.now(), text, targetLang })
			openModal.translate()
		},
		onLinkPress,
		onFocusReachedEnd: () => {
			pauseFocus('paused', { persist: true })
		}
	})

	const isFocusRunning = focusStatus === 'running'
	const autoScrollPxPerSec = calculateAutoScrollPxPerSec({
		speed: scrollSpeed,
		fontSize: restUiProperties.fontSize,
		lineHeight: restUiProperties.lineHeight,
		padding: restUiProperties.padding,
		viewportWidth
	})
	const prevFocusRunningRef = useRef(false)

	useEffect(() => {
		if (readerLoading) {
			prevFocusRunningRef.current = false
			return
		}
		if (isFocusRunning !== prevFocusRunningRef.current) {
			prevFocusRunningRef.current = isFocusRunning
			injectJavaScript(
				`if (typeof window.setFocusAutoScroll === 'function') { window.setFocusAutoScroll(${isFocusRunning}, ${autoScrollPxPerSec}); }`
			)
			return
		}
		if (isFocusRunning) {
			injectJavaScript(
				`if (typeof window.updateFocusScrollSpeed === 'function') { window.updateFocusScrollSpeed(${autoScrollPxPerSec}); }`
			)
		}
	}, [autoScrollPxPerSec, injectJavaScript, isFocusRunning, readerLoading])

	const handleToggleFocus = useCallback(() => {
		markReadingActivity()
		const started = toggleFocus()
		if (started) {
			usedFocusInSegmentRef.current = true
			injectJavaScript(`if (typeof removeAllTextSelection === 'function') { removeAllTextSelection(); }`)
		}
		const snapshot = latestSessionSnapshotRef.current
		trackEvent('focus_mode_toggled', {
			enabled: started,
			book_slug: slug,
			book_title: snapshot.bookTitle,
			scroll_speed: snapshot.scrollSpeed,
			progress_percent: snapshot.progress,
			chapter_title: snapshot.chapterTitle
		})
		addAnalyticsBreadcrumb(
			started ? 'Started focus mode' : 'Paused focus mode',
			{ book_slug: slug, scroll_speed: snapshot.scrollSpeed }
		)
		return started
	}, [injectJavaScript, markReadingActivity, slug, toggleFocus])

	const handleStepSpeed = useCallback(
		(direction: 1 | -1) => {
			markReadingActivity()
			stepScrollSpeed(direction * FOCUS_SPEED_STEP)
		},
		[markReadingActivity, stepScrollSpeed]
	)

	const handleSetSpeed = useCallback(
		(speed: number) => {
			markReadingActivity()
			setScrollSpeed(speed)
		},
		[markReadingActivity, setScrollSpeed]
	)

	// eslint-disable-next-line
	const [defaultProperties] = useState({
		scrollPosition,
		theme: styleTag,
		reactions: reactionBookList
	})
	const lastAppliedStyleRef = useRef(defaultProperties.theme)
	const lastAppliedReactionsRef = useRef(
		getReactionsSignature(defaultProperties.reactions)
	)

	useEffect(() => {
		if (!slug || !ebook) return
		let active = true
		void revalidateEbookIfChanged(slug).then(updated => {
			if (active && updated) {
				queryClient.setQueryData(QueryKeys.ebook.bySlug(slug), updated)
			}
		})
		return () => {
			active = false
		}
	}, [ebook, queryClient, slug])

	useEffect(() => {
		if (!ebook || !readerLoading) return
		const timer = setTimeout(() => setReaderLoading(false), READER_LOADING_FALLBACK_MS)
		return () => clearTimeout(timer)
	}, [ebook, readerLoading])

	useEffect(() => {
		setOptions({
			statusBarStyle: colorScheme.statusBar,
			navigationBarColor: colorScheme.colorPalette.background.darker,
			navigationBarHidden: true,
			statusBarTranslucent: true,
			statusBarHidden: !readerHeaderVisible,
			statusBarColor: readerHeaderVisible
				? colorScheme.colorPalette.background.darker
				: colorScheme.colorPalette.background.normal
		})
	}, [colorScheme, setOptions, readerHeaderVisible])

	useEffect(() => {
		if (readerLoading) return
		if (styleTag === lastAppliedStyleRef.current) return
		lastAppliedStyleRef.current = styleTag
		injectJavaScript(injectStyle(styleTag))
	}, [injectJavaScript, readerLoading, styleTag])

	useEffect(() => {
		if (readerLoading) return
		const nextSignature = getReactionsSignature(reactionBookList)
		if (nextSignature === lastAppliedReactionsRef.current) return
		lastAppliedReactionsRef.current = nextSignature
		injectJavaScript(reactionsScript(reactionBookList))
	}, [injectJavaScript, reactionBookList, readerLoading])

	useEffect(() => {
		loadStartedAtRef.current = Date.now()
		reportedFocusMsRef.current = 0
		reportedTotalMsRef.current = 0
		segmentStartProgressRef.current = 0
		usedFocusInSegmentRef.current = false
	}, [slug])

	useEffect(() => {
		if (isFocusRunning) {
			usedFocusInSegmentRef.current = true
		}
	}, [isFocusRunning])

	useEffect(() => {
		if (!ebook || !slug || openedSlugRef.current === slug) return
		openedSlugRef.current = slug
		const snapshot = latestSessionSnapshotRef.current
		segmentStartProgressRef.current = snapshot.progress
		trackEvent('reader_opened', {
			book_slug: slug,
			book_title: ebook.title,
			chapters_count: ebook.chapters?.length ?? 0,
			is_resuming: initialScrollPosition > 0,
			reader_theme: snapshot.themeSlug,
			reader_theme_title: snapshot.themeTitle,
			reader_font: snapshot.fontTitle,
			reader_font_size: snapshot.fontSize,
			focus_scroll_speed: snapshot.scrollSpeed
		})
		syncPersonProperties({
			last_book_slug: slug,
			last_book_title: ebook.title,
			has_opened_reader: true
		})
		addAnalyticsBreadcrumb('Opened reader', {
			slug,
			title: ebook.title
		})
	}, [ebook, initialScrollPosition, slug])

	const flushReadingSessionEnd = useCallback(
		(reason: 'background' | 'exit') => {
			if (openedSlugRef.current !== slug) return
			const { focusMs, totalMs } = getLiveVisitMs()
			const deltaFocusMs = Math.max(
				0,
				Math.round(focusMs - reportedFocusMsRef.current)
			)
			const deltaTotalMs = Math.max(
				deltaFocusMs,
				Math.round(totalMs - reportedTotalMsRef.current)
			)
			if (deltaTotalMs < 1000 && deltaFocusMs < 1000) return

			const snapshot = latestSessionSnapshotRef.current
			const progressDelta = Number(
				(snapshot.progress - segmentStartProgressRef.current).toFixed(2)
			)
			reportedFocusMsRef.current = focusMs
			reportedTotalMsRef.current = totalMs
			segmentStartProgressRef.current = snapshot.progress
			const usedFocus = deltaFocusMs > 0 || usedFocusInSegmentRef.current
			usedFocusInSegmentRef.current = false

			trackEvent('reading_session_ended', {
				reason,
				book_slug: slug,
				book_title: snapshot.bookTitle,
				reading_time_ms: deltaTotalMs,
				reading_time_seconds: Math.round(deltaTotalMs / 1000),
				focus_time_ms: deltaFocusMs,
				passive_time_ms: Math.max(0, deltaTotalMs - deltaFocusMs),
				focus_percentage:
					deltaTotalMs > 0
						? Math.min(100, Math.round((deltaFocusMs / deltaTotalMs) * 100))
						: 0,
				used_focus_mode: usedFocus,
				progress_percent: snapshot.progress,
				progress_delta: progressDelta,
				chapter_title: snapshot.chapterTitle,
				reader_theme: snapshot.themeSlug,
				reader_theme_title: snapshot.themeTitle,
				reader_font: snapshot.fontTitle,
				reader_font_size: snapshot.fontSize,
				focus_scroll_speed: snapshot.scrollSpeed
			})
		},
		[getLiveVisitMs, slug]
	)

	useEffect(() => {
		const subscription = AppState.addEventListener('change', nextState => {
			if (nextState === 'background') {
				flushReadingSessionEnd('background')
			}
		})
		return () => {
			subscription.remove()
			flushReadingSessionEnd('exit')
		}
	}, [flushReadingSessionEnd])

	return {
		ebook,
		readerLoading,
		readerHeaderVisible,
		colorScheme,
		viewerReference,
		setReaderHeaderVisible,
		setReaderLoading,
		injectJavaScript,
		modalRefs,
		activeReactionPressedId,
		ebookRequestLoading,
		readingProgress,
		ebookRequestRefetching,
		openModal,
		onMessage,
		reactionBookList,
		defaultProperties,
		styleTag,
		translateRequest,
		onLinkPress,
		markReadingActivity,
		readingSessionId: sessionId,
		getLiveSessionMs,
		focusStatus,
		scrollSpeed,
		liveFocusMs,
		liveTotalMs,
		onToggleFocus: handleToggleFocus,
		onStartFocus: startFocus,
		onPauseFocus: () => pauseFocus('paused', { persist: true }),
		onStepSpeed: handleStepSpeed,
		onSetSpeed: handleSetSpeed
	}
}
