import { shareText } from '@/utils/share-text'
import { errorToast } from '@/utils/toast'
import type { CreateReaction } from '@/shared/api-client'
import { Linking, NativeModules, Platform } from 'react-native'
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
	Reaction = 'reaction'
}
export interface WebviewMessageType {
	type: ReaderMessageType
	payload: {
		id: string
		text: string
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
	createReaction: (data: CreateReaction) => void
	setActiveReactionPressed: (id: string) => void
}

export const useReaderMessage = ({
	onFinishBookPress,
	onContentLoadEnd,
	slug,
	onScroll,
	setActiveReactionPressed,
	createReaction
}: ReaderMessageProperties) => {
	const onMessage = async (event: WebViewMessageEvent) => {
		const parsedEvent = JSON.parse(event.nativeEvent.data) as WebviewMessageType
		const { type, payload } = parsedEvent
		if (type === ReaderMessageType.FinishLoading) {
			console.log('Finish loading')
			onContentLoadEnd()
		}
		if (type === ReaderMessageType.Share) {
			await shareText(payload.text)
		}
		if (type === ReaderMessageType.Translate) {
			const link = `https://translate.google.com/?sl=auto&tl=${deviceLanguage}&text=${payload.text}`
			console.log(link)
			await Linking.openURL(link)
		}
		if (type === ReaderMessageType.Reaction) {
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
		if (type === ReaderMessageType.Scroll)
			onScroll({
				scrollTop: payload.scrollTop,
				progress: payload.progress,
				chapter: {
					chapterTitle: payload.chapter.chapterTitle,
					chapterLink: payload.chapter.chapterLink,
					chapterProgress: payload.chapter.chapterProgress
				}
			})
		if (type === ReaderMessageType.FinishBook) onFinishBookPress(slug)
		if (
			type === ReaderMessageType.MarkClick &&
			payload.id !== null &&
			payload.id !== undefined
		) {
			console.log('Mark click', payload.id)
			setActiveReactionPressed(payload.id)
		}
	}

	return {
		onMessage
	}
}
