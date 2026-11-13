import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import type { ReadingProgressType } from '@/screens/reader/functions/useReadingProgress/useReadingProgress'
import { Title } from '@/ui'
import { haptics } from '@/utils/haptics'
import {
	BottomSheetBackdrop,
	BottomSheetModal,
	BottomSheetSectionList,
	type BottomSheetSectionListMethods,
	TouchableOpacity
} from '@gorhom/bottom-sheet'
import type { EbookOutputChaptersInner } from '@/shared/api-client'
import { type FC, type RefObject, useMemo, useRef } from 'react'
import { ReduceMotion } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export interface ReaderChaptersProperties {
	sheetRef: RefObject<BottomSheetModal>
	chapters: EbookOutputChaptersInner[]
	changeChapter: (link: string) => void
	colorScheme: ThemePackType
	activeChapter: ReadingProgressType['chapter']
}

const ReaderChapters: FC<ReaderChaptersProperties> = ({
	sheetRef,
	chapters,
	changeChapter,
	colorScheme,
	activeChapter
}) => {
	const { bottom } = useSafeAreaInsets()
	const sections = useMemo(
		() =>
			chapters.map(chapter => ({
				title: chapter.title,
				data: chapter.children
			})),
		[chapters]
	)

	const bottomSheetSectionListReference =
		useRef<BottomSheetSectionListMethods>(null)

	return (
		<BottomSheetModal
			overrideReduceMotion={ReduceMotion.Never}
			enableDynamicSizing={false}
			enableContentPanningGesture
			enableHandlePanningGesture
			enablePanDownToClose
			enableOverDrag
			index={0}
			ref={sheetRef}
			snapPoints={['40%', '80%']}
			handleIndicatorStyle={{ backgroundColor: colorScheme.colorPalette.text }}
			style={{
				borderColor: colorScheme.colorPalette.background.lighter,
				borderWidth: 1,
				borderTopLeftRadius: 16,
				borderTopRightRadius: 16
			}}
			backgroundStyle={{
				backgroundColor: colorScheme.colorPalette.background.darker
			}}
			backdropComponent={backdropProperties => (
				<BottomSheetBackdrop
					disappearsOnIndex={-1}
					appearsOnIndex={0}
					{...backdropProperties}
					enableTouchThrough
				/>
			)}>
			<BottomSheetSectionList
				stickySectionHeadersEnabled
				scrollToOverflowEnabled
				nestedScrollEnabled
				sections={sections}
				keyExtractor={(item, index) => `${item.link}-${index}`}
				ref={bottomSheetSectionListReference}
				showsVerticalScrollIndicator={false}
				className='mt-2 h-full'
				contentContainerStyle={{
					paddingBottom: Math.max(bottom, 16) + 8
				}}
				style={{
					backgroundColor: colorScheme.colorPalette.background.darker
				}}
				renderSectionHeader={({ section }) => (
					<Title
						weight='bold'
						numberOfLines={2}
						className='mt-[-1px] border-b-[1px] px-4 py-3'
						size={'xxl'}
						color={colorScheme.colorPalette.text}
						style={{
							borderColor: colorScheme.colorPalette.background.lighter,
							backgroundColor: colorScheme.colorPalette.background.darker
						}}>
						{section.title}
					</Title>
				)}
				renderItem={({ item: chapter }) => (
					<TouchableOpacity
						activeOpacity={0.75}
						className='w-full flex-row items-center justify-between border-b-[1px] px-4 py-3.5'
						style={{
							backgroundColor:
								activeChapter?.link === chapter.link
									? colorScheme.colorPalette.background.normal
									: colorScheme.colorPalette.background.lighter,
							borderColor: colorScheme.colorPalette.background.normal
						}}
						onPress={() => {
							haptics.selection()
							sheetRef.current?.dismiss()
							changeChapter(chapter.link)
						}}>
						<Title
							numberOfLines={2}
							size={'lg'}
							weight='semiBold'
							style={{
								color: colorScheme.colorPalette.text,
								flex: 1,
								paddingRight: 12
							}}>
							{chapter.name}
						</Title>
						{chapter.link === activeChapter?.link && (
							<Title
								numberOfLines={1}
								size={'md'}
								weight='semiBold'
								style={{
									color: colorScheme.colorPalette.text,
									paddingLeft: 4
								}}>
								{Number(activeChapter?.progress || 0).toFixed(1) + '%'}
							</Title>
						)}
					</TouchableOpacity>
				)}
			/>
		</BottomSheetModal>
	)
}

export default ReaderChapters
