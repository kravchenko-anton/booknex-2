import { useTypedNavigation } from '@/hooks'
import { useCustomizationStore } from '@/screens/reader/components/reader-customization/customization-store'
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
import { useCallback, useEffect, useRef, useState } from 'react'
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
		getLiveSessionMs
	} = useReadingProgress({ slug, readerLoading, initialScrollPosition })

	const { onFinish } = useFinishBook(clearProgress)
	const { openModal, modalRefs, reactionModal } = useModalReference(
		setReaderHeaderVisible,
		{
			onOpenModal: () =>
				injectReaderJavaScript(
					viewerReference.current,
					`removeAllTextSelection()`
				)
		}
	)

	const injectJavaScript = useCallback((script: string) => {
		injectReaderJavaScript(viewerReference.current, script)
	}, [])

	const { top: topInset, bottom: bottomInset } = useSafeAreaInsets()
	const styleTag = getStyleTag({
		colorScheme,
		topInset,
		bottomInset,
		...restUiProperties
	})

	const onLinkPress = useCallback(
		({ href, text }: { href: string; text?: string }) => {
			confirmReaderLinkPress({
				href,
				text,
				onFollowInternalLink: targetId =>
					injectJavaScript(`scrollToChapter(${JSON.stringify(targetId)})`)
			})
		},
		[injectJavaScript]
	)

	const { onMessage } = useReaderMessage({
		slug,
		onFinishBookPress: onFinish,
		onContentLoadEnd: () => {
			setReaderLoading(false)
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
			setActiveReactionPressedId(
				reactionBookList.find(reaction => reaction.id === id)?.id || null
			)
			reactionModal.open()
		},
		onTranslate: ({ text, targetLang }) => {
			markReadingActivity()
			setTranslateRequest({ id: Date.now(), text, targetLang })
			openModal.translate()
		},
		onLinkPress
	})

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
		getLiveSessionMs
	}
}
