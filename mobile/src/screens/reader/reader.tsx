import { useTypedRoute } from '@/hooks'
import ReaderChapters from '@/screens/reader/components/chapters-modal/reader-chapters'
import { ReactionInfo } from '@/screens/reader/components/reaction-info/reaction-info'
import ReaderCustomization from '@/screens/reader/components/reader-customization/reader-customization'
import { ReaderLoading } from '@/screens/reader/components/reader-loading'
import { ReaderGoalCelebration } from '@/screens/reader/components/reader-goal-celebration'
import ReaderMenu from '@/screens/reader/components/reader-menu/reader-menu'
import ReaderViewer from '@/screens/reader/components/reader-viewer/reader-viewer'
import { Translator } from '@/screens/reader/components/translator/translator'
import { useReader } from '@/screens/reader/functions/useReader'
import type { EbookOutputChaptersInner } from '@/shared/api-client'
import { trackEvent } from '@/utils/posthog'
import { Loader } from '@/ui'
import { View } from 'react-native'

const findChapterTitle = (
	chapters: EbookOutputChaptersInner[] | undefined,
	link: string
): string | undefined => {
	if (!chapters?.length) return undefined
	for (const chapter of chapters) {
		const matched = chapter.children?.find(child => child.link === link)
		if (matched) return matched.name || chapter.title
	}
	return undefined
}

const ReaderContent = ({
	slug,
	initialScrollPosition
}: {
	slug: string
	initialScrollPosition: number
}) => {
	const reader = useReader(slug, initialScrollPosition)
	if (!reader.ebook || reader.ebookRequestLoading)
		return (
			<Loader background={reader.colorScheme.colorPalette.background.normal} />
		)
	return (
		<View
			style={{
				flex: 1,
				backgroundColor: reader.colorScheme.colorPalette.background.normal
			}}>
			<ReaderLoading
				loading={reader.readerLoading}
				backgroundColor={reader.colorScheme.colorPalette.background.normal}
			/>
			<ReaderViewer
				key={slug}
				slug={slug}
				colorScheme={reader.colorScheme}
				defaultProperties={reader.defaultProperties}
				ref={reader.viewerReference}
				readerUiVisible={reader.readerHeaderVisible}
				onMessage={reader.onMessage}
				onLinkPress={reader.onLinkPress}
				{...reader.ebook}
			/>
			<ReaderMenu
				bookSlug={slug}
				colorScheme={reader.colorScheme}
				readingProgress={reader.readingProgress}
				bookTitle={reader.ebook.title}
				visible={reader.readerHeaderVisible}
				loading={reader.readerLoading}
				focusStatus={reader.focusStatus}
				scrollSpeed={reader.scrollSpeed}
				liveFocusMs={reader.liveFocusMs}
				liveTotalMs={reader.liveTotalMs}
				onToggleFocus={reader.onToggleFocus}
				onStepSpeed={reader.onStepSpeed}
				onSetSpeed={reader.onSetSpeed}
				onToggleChrome={() => {
					reader.markReadingActivity()
					reader.setReaderHeaderVisible(visible => !visible)
				}}
				onCloseChrome={() => reader.setReaderHeaderVisible(false)}
				onChapterIconPress={() => {
					reader.markReadingActivity()
					trackEvent('reader_chapters_opened', {
						book_slug: slug,
						book_title: reader.ebook?.title,
						current_progress: reader.readingProgress.progress,
						chapters_count: reader.ebook?.chapters?.length ?? 0
					})
					reader.openModal.chaptersList()
				}}
				onSelectThemeIconPress={() => {
					reader.markReadingActivity()
					reader.openModal.readingSettings()
				}}
				onProgressChange={value => {
					reader.markReadingActivity()
					const targetProgress = Number(
						(Math.min(1, Math.max(0, value)) * 100).toFixed(1)
					)
					trackEvent('reader_progress_scrubbed', {
						book_slug: slug,
						book_title: reader.ebook?.title,
						from_progress: reader.readingProgress.progress,
						target_progress: targetProgress,
						delta_progress: Number(
							(targetProgress - reader.readingProgress.progress).toFixed(1)
						)
					})
					reader.injectJavaScript(`scrollToProgress(${JSON.stringify(value)})`)
				}}
			/>

			<ReaderChapters
				activeChapter={reader.readingProgress.chapter}
				colorScheme={reader.colorScheme}
				chapters={reader.ebook.chapters}
				sheetRef={reader.modalRefs.chaptersListModalReference}
				changeChapter={link => {
					reader.markReadingActivity()
					trackEvent('reader_chapter_selected', {
						book_slug: slug,
						book_title: reader.ebook?.title,
						chapter_link: link,
						chapter_title: findChapterTitle(reader.ebook?.chapters, link),
						from_progress: reader.readingProgress.progress
					})
					reader.injectJavaScript(`scrollToChapter(${JSON.stringify(link)})`)
				}}
			/>

			<ReaderCustomization
				sheetRef={reader.modalRefs.readingSettingsModalReference}
			/>
			<ReactionInfo
				slug={slug}
				colorScheme={reader.colorScheme}
				sheetRef={reader.modalRefs.reactionModalReference}
				activeReactionPressed={
					reader.reactionBookList.find(
						reaction => reaction.id === reader.activeReactionPressedId
					) || null
				}
			/>
			<Translator
				sheetRef={reader.modalRefs.translatorModalReference}
				colorScheme={reader.colorScheme}
				request={reader.translateRequest}
			/>
			<ReaderGoalCelebration
				sessionId={reader.readingSessionId}
				getLiveSessionMs={reader.getLiveSessionMs}
				disabled={reader.readerLoading}
			/>
		</View>
	)
}

const Reader = () => {
	const { params } = useTypedRoute<'Reader'>()

	return (
		<ReaderContent
			key={params.slug}
			slug={params.slug}
			initialScrollPosition={params.initialScrollPosition}
		/>
	)
}

export default Reader
