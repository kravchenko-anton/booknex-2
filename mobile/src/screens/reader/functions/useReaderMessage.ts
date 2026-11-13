import { haptics } from '@/utils/haptics'
import { reportError } from '@/utils/error-tracking'
import { trackEvent } from '@/utils/posthog'
import { shareText } from '@/utils/share-text'
import { errorToast } from '@/utils/toast'
import type { CreateReaction } from '@/shared/api-client'
import { NativeModules, Platform } from 'react-native'
import type { WebViewMessageEvent } from 'react-native-webview'
import type { reactionsTitles } from '@/shared/reactions'

const languageCode = (locale?: string) =>
	locale?.replace('_', '-').split('-')[0] || 'en'

// SettingsManager.settings is gone on the New Architecture, so AppleLocale throws.
const deviceLanguage = (() => {
	const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale
	if (intlLocale) return languageCode(intlLocale)

	const settings = NativeModules.SettingsManager?.settings as
		| { AppleLocale?: string; AppleLanguages?: string[] }
		| undefined
	const iosLocale = settings?.AppleLocale ?? settings?.AppleLanguages?.[0]
	const androidLocale = NativeModules.I18nManager?.localeIdentifier as
		| string
		| undefined

	return languageCode(Platform.OS === 'ios' ? iosLocale : androidLocale)
})()

export enum ReaderMessageType {
	Scroll = 'scroll',
	SelectionLimitFail = 'selection-limit-fail',
	FinishLoading = 'finish-loading',
	FinishBook = 'finishBook',
	MarkClick = 'mark-click',
	Share = 'share',
	Translate = 'translate',
	Reaction = 'reaction',
	ToggleChrome = 'toggle-chrome',
	LinkPress = 'link-press',
	FocusReachedEnd = 'focus-reached-end'
}
export interface WebviewMessageType {
	type: ReaderMessageType
	payload: {
		id: string
		text: string
		href?: string
		range: {
			startOffset: number
			endOffset: number
			xpath: string
		}
		reaction: reactionsTitles
		scrollTop: number
		progress: number
		chapter: {
			chapterTitle: string
			chapterLink: string
			chapterProgress: number
		}
	}
}

export interface ReaderMessageProperties {
	onScroll: (
		payload: Pick<
			WebviewMessageType['payload'],
			'chapter' | 'progress' | 'scrollTop'
		>
	) => void
	slug: string
	onFinishBookPress: (slug: string) => void
	onContentLoadEnd: () => void
	onToggleChrome: () => void
	createReaction: (data: CreateReaction) => void
	setActiveReactionPressed: (id: string) => void
	onTranslate: (payload: { text: string; targetLang: string }) => void
	onLinkPress: (payload: { href: string; text?: string }) => void
	onFocusReachedEnd?: () => void
}

export const useReaderMessage = ({
	onFinishBookPress,
	onContentLoadEnd,
	onToggleChrome,
	slug,
	onScroll,
	setActiveReactionPressed,
	createReaction,
	onTranslate,
	onLinkPress,
	onFocusReachedEnd
}: ReaderMessageProperties) => {
	const onMessage = async (event: WebViewMessageEvent) => {
		let parsedEvent: WebviewMessageType
		try {
			parsedEvent = JSON.parse(event.nativeEvent.data) as WebviewMessageType
		} catch (error) {
			reportError(error, {
				scope: 'reader:webview-message',
				action: 'Parse WebView message',
				level: 'warning',
				extra: { slug, rawData: event.nativeEvent.data }
			})
			return
		}
		const { type, payload } = parsedEvent
		if (type === ReaderMessageType.FinishLoading) {
			onContentLoadEnd()
			return
		}
		if (type === ReaderMessageType.ToggleChrome) {
			haptics.soft()
			onToggleChrome()
			return
		}
		if (type === ReaderMessageType.FocusReachedEnd) {
			onFocusReachedEnd?.()
			return
		}
		if (!payload) return
		if (type === ReaderMessageType.LinkPress && payload.href) {
			onLinkPress({ href: payload.href, text: payload.text })
			return
		}
		if (type === ReaderMessageType.Share) {
			haptics.light()
			trackEvent('text_shared', {
				book_slug: slug,
				text_length: payload.text?.length ?? 0
			})
			await shareText(payload.text)
		}
		if (type === ReaderMessageType.Translate && payload.text?.trim()) {
			haptics.light()
			trackEvent('text_translated', {
				book_slug: slug,
				text_length: payload.text.trim().length,
				target_lang: deviceLanguage
			})
			onTranslate({
				text: payload.text,
				targetLang: deviceLanguage
			})
		}
		if (type === ReaderMessageType.Reaction) {
			haptics.light()
			console.log('🚂', {
				bookSlug: slug,
				id: Math.random().toString(),
				createAt: new Date(),
				text: payload.text,
				range: {
					startOffset: payload.range.startOffset,
					endOffset: payload.range.endOffset,
					xpath: payload.range.xpath
				},
				reaction: payload.reaction
			})
			createReaction({
				startOffset: payload.range.startOffset,
				endOffset: payload.range.endOffset,
				xpath: payload.range.xpath,
				text: payload.text,
				type: payload.reaction,
				bookId: slug
			})
		}
		if (type === ReaderMessageType.SelectionLimitFail)
			errorToast('Selected text is too long')
		if (type === ReaderMessageType.Scroll && payload.chapter)
			onScroll({
				scrollTop: payload.scrollTop,
				progress: payload.progress,
				chapter: {
					chapterTitle: payload.chapter.chapterTitle,
					chapterLink: payload.chapter.chapterLink,
					chapterProgress: payload.chapter.chapterProgress
				}
			})
		if (type === ReaderMessageType.FinishBook) {
			haptics.medium()
			onFinishBookPress(slug)
		}
		if (
			type === ReaderMessageType.MarkClick &&
			payload.id !== null &&
			payload.id !== undefined
		) {
			haptics.light()
			console.log('Mark click', payload.id)
			setActiveReactionPressed(payload.id)
		}
	}

	return {
		onMessage
	}
}
