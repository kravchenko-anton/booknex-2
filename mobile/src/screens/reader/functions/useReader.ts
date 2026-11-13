import { useTypedNavigation } from '@/hooks'
import { useCustomizationStore } from '@/screens/reader/components/reader-customization/customization-store'
import { confirmReaderLinkPress } from '@/screens/reader/functions/handle-reader-link'
import { injectReaderJavaScript } from '@/screens/reader/functions/inject-javascript'
import { loadEbookBySlug } from '@/screens/reader/functions/load-ebook'
import { useFinishBook } from '@/screens/reader/functions/useFinishBook'
import { useModalReference } from '@/screens/reader/functions/useModalReference'
import { useReactions } from '@/screens/reader/functions/useReactions'
import { useReaderMessage } from '@/screens/reader/functions/useReaderMessage'
import { useReadingProgress } from '@/screens/reader/functions/useReadingProgress/useReadingProgress'
import {
	getStyleTag,
	injectStyle
} from '@/screens/reader/injections/styles-injection'
import { useQuery } from '@tanstack/react-query'
import type { EbookOutput } from '@/shared/api-client'
import { QueryKeys } from '@/shared/utils/query-keys'
import type { TranslateRequest } from '@/screens/reader/components/translator/translator'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type WebView from 'react-native-webview'

const reactionsScript = (reactions: unknown) =>
	`if (typeof wrapReactionsInMarkTag === 'function') { wrapReactionsInMarkTag(${JSON.stringify(reactions)}); }`

export const useReader = (slug: string, initialScrollPosition: number) => {
	const { setOptions } = useTypedNavigation()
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
		gcTime: Number.MAX_SAFE_INTEGER,
		staleTime: 0
	})

	const {
		readingProgress,
		scrollPosition,
		updateReadingProgress,
		clearProgress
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
	const styleTagRef = useRef(styleTag)
	styleTagRef.current = styleTag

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
			injectJavaScript(injectStyle(styleTagRef.current))
			injectJavaScript(reactionsScript(reactionBookList))
		},
		onToggleChrome: () =>
			setReaderHeaderVisible(visible => !visible),
		onScroll: updateReadingProgress,
		createReaction: createReaction,
		setActiveReactionPressed: id => {
			setActiveReactionPressedId(
				reactionBookList.find(reaction => reaction.id === id)?.id || null
			)
			reactionModal.open()
		},
		onTranslate: ({ text, targetLang }) => {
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
		injectJavaScript(injectStyle(styleTag))
	}, [injectJavaScript, readerLoading, styleTag])

	useEffect(() => {
		if (readerLoading) return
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
		onLinkPress
	}
}
