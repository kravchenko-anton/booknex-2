import api from '@/api'
import type { CompareReadingBooksType } from '@/screens/library/compareReadingBooks'
import { useFinishBook } from '@/screens/reader/functions/useFinishBook'
import {
	hasLocalParsedEbook,
	loadEbookBySlug
} from '@/screens/reader/functions/load-ebook'
import { AnimatedIcon, AnimatedPress, Image, Title } from '@/ui'
import { settings } from '@/ui/book-card/settings'
import ProgressBar from '@/ui/progress-bar/progress-bar'
import SelectItem from '@/ui/select-list/select-list-item'
import { haptics } from '@/utils/haptics'
import { addAnalyticsBreadcrumb, trackEvent } from '@/utils/posthog'
import { shareBookWithAuthor } from '@/utils/share-text'
import { authorName } from '@/utils/author-name'
import { errorToast, successToast } from '@/utils/toast'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { useNetInfo } from '@react-native-community/netinfo'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { UserLibraryOutputReadingBooksInner } from '@/shared/api-client'
import { Color } from '@/shared/colors'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { Check, Download, MoreHorizontal, Share, Trash } from '@/shared/icons/react-native'
import React, { type FC, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { ReduceMotion } from 'react-native-reanimated'
import Animated, { JumpingTransition } from 'react-native-reanimated'

interface ReadingListProperties {
	data: CompareReadingBooksType[]
	navigate: any
}

export const ReadingList: FC<ReadingListProperties> = ({ data, navigate }) => {
	const queryClient = useQueryClient()
	const { isConnected } = useNetInfo()
	const sheetReference = useRef<BottomSheetModal>(null)
	const { mutateAsync: removeFromLibrary } = useMutation({
		mutationKey: MutationKeys.book.removeFromLibrary,
		mutationFn: (slug: string) => api.user.removeFromLibrary(slug)
	})
	const [activeBookModalContent, setActiveBookModalContent] = useState<Omit<
		UserLibraryOutputReadingBooksInner,
		'readingHistory' | 'rating'
	> | null>(null)
	const [activeBookCached, setActiveBookCached] = useState(false)

	useEffect(() => {
		const slug = activeBookModalContent?.slug
		if (!slug) {
			setActiveBookCached(false)
			return
		}
		if (queryClient.getQueryData(QueryKeys.ebook.bySlug(slug)) !== undefined) {
			setActiveBookCached(true)
			return
		}
		let active = true
		setActiveBookCached(false)
		void hasLocalParsedEbook(slug).then(cached => {
			if (active) setActiveBookCached(cached)
		})
		return () => {
			active = false
		}
	}, [activeBookModalContent?.slug, queryClient])

	const { onFinish, finishReadingLoading } = useFinishBook(() =>
		sheetReference.current?.dismiss()
	)

	const onRemoveFromLibrary = async (slug: string) => {
		try {
			await removeFromLibrary(slug)
			haptics.light()
			trackEvent('book_removed_from_library', {
				book_slug: slug
			})
			addAnalyticsBreadcrumb('Removed book from library', { slug })
			await queryClient.invalidateQueries({
				queryKey: QueryKeys.library
			})
		} catch (error) {
			errorToast(error, {
				scope: 'library:remove-book',
				action: 'Remove book from library',
				extra: { slug }
			})
		}
	}

	if (data.length === 0) return null
	return (
		<View className='bg-foreground border-bordered mb-0 ml-2 mt-4 rounded-[14px] rounded-r-none border-[1px] border-r-0 p-3 px-0'>
			<View className='px-4'>
				<Title weight='bold' color={Color.white}>
					Reading now
				</Title>
				<Title weight='regular' className='mb-4' size={'sm'} color={Color.gray}>
					{data.length.toString()} books
				</Title>
			</View>
			<Animated.FlatList
				horizontal
				showsHorizontalScrollIndicator={false}
				layout={JumpingTransition}
				directionalLockEnabled
				bounces={false}
				alwaysBounceHorizontal={false}
				ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
				data={data}
				contentContainerStyle={{
					paddingHorizontal: 16,
					paddingBottom: 8,
					paddingRight: 20
				}}
				renderItem={({ item: book }: { item: CompareReadingBooksType }) => (
					<Animated.View
						style={{
							width: settings.width.md
						}}>
						<View className='relative'>
							<AnimatedPress
								haptic='light'
								pressScale={0.97}
								pressTranslateY={1}
								onPress={() => {
									trackEvent('reading_book_resumed', {
										book_slug: book.slug,
										book_title: book.title,
										progress_percent: book.progress || 0
									})
									navigate('Reader', {
										slug: book.slug,
										initialScrollPosition: book.scrollPosition
									})
								}}>
								<Image
									width={settings.width.md}
									height={settings.height.md}
									url={book.picture}
									className='mb-2'
								/>
							</AnimatedPress>

							<View className='absolute bottom-3 right-2'>
								<AnimatedIcon
									icon={MoreHorizontal}
									size={'sm'}
									variant='muted'
									onPress={() => {
										const { scrollPosition, progress, ...rest } = book
										setActiveBookModalContent(rest)
										sheetReference.current?.present()
									}}
								/>
							</View>
						</View>
						<ProgressBar
							progress={Math.min(1, Math.max(0, (book.progress || 0) / 100))}
						/>

						<Title
							numberOfLines={2}
							size='sm'
							weight='medium'
							className='mt-1 px-0.5'>
							{book.title}
						</Title>
					</Animated.View>
				)}
			/>

			<BottomSheetModal
				overrideReduceMotion={ReduceMotion.Never}
				enableDynamicSizing={false}
				enableContentPanningGesture
				enableHandlePanningGesture
				enablePanDownToClose
				enableOverDrag
				index={0}
				ref={sheetReference}
				snapPoints={[300]}
				handleIndicatorStyle={{ backgroundColor: Color.gray }}
				style={{
					borderColor: Color.bordered,
					borderWidth: 1,
					borderTopLeftRadius: 16,
					borderTopRightRadius: 16
				}}
				backgroundStyle={{
					backgroundColor: Color.foreground
				}}
				backdropComponent={backdropProperties => (
					<BottomSheetBackdrop
						disappearsOnIndex={-1}
						appearsOnIndex={0}
						{...backdropProperties}
						enableTouchThrough
					/>
				)}>
				<View className='mx-4'>
					<View className='border-b-bordered w-full flex-row gap-5 pb-2'>
						<Image
							width={50}
							height={70}
							borderRadius={4}
							url={activeBookModalContent?.picture}
						/>
						<View className='max-w-[80%]'>
							<Title size='xl' weight='bold'>
								{activeBookModalContent?.title}
							</Title>
							<Title size='md' weight='regular' color={Color.gray}>
								{authorName(activeBookModalContent?.author)}
							</Title>
						</View>
					</View>
					<View className='border-bordered border-t-2' />
					<View className='mt-2'>
						<SelectItem
							icon={Share}
							title={'Share'}
							color={Color.white}
							onPress={() => {
								shareBookWithAuthor(
									String(activeBookModalContent?.title),
									authorName(activeBookModalContent?.author)
								)
								sheetReference.current?.dismiss()
							}}
						/>
						{!activeBookCached && isConnected ? (
							<SelectItem
								icon={Download}
								title={'Download book to read offline'}
								color={Color.white}
								onPress={() => {
									const slug = activeBookModalContent?.slug
									if (!slug) return
									void queryClient
										.fetchQuery({
											queryKey: QueryKeys.ebook.bySlug(slug),
											queryFn: () => loadEbookBySlug(slug),
											staleTime: 1000 * 60 * 30,
											gcTime: 1000 * 60 * 15
										})
										.then(() => {
											setActiveBookCached(true)
											trackEvent('book_downloaded_offline', {
												book_slug: slug,
												book_title: activeBookModalContent?.title
											})
											successToast('Book downloaded successfully')
										})
										.catch(error => {
											errorToast(error, {
												scope: 'library:download-ebook',
												action: 'Download book to read offline',
												extra: { slug }
											})
										})

									sheetReference.current?.dismiss()
								}}
							/>
						) : null}
						<SelectItem
							icon={Check}
							title={'Mark as read'}
							color={Color.white}
							haptic='medium'
							onPress={() => {
								const slug = activeBookModalContent?.slug
								if (slug && !finishReadingLoading) {
									void onFinish(slug)
									sheetReference.current?.dismiss()
								}
							}}
						/>
						<SelectItem
							icon={Trash}
							title={'Remove from library'}
							color={Color.white}
							haptic='warning'
							onPress={() => {
								const slug = activeBookModalContent?.slug
								if (slug) {
									void onRemoveFromLibrary(slug)
									sheetReference.current?.dismiss()
								}
							}}
						/>
					</View>
				</View>
			</BottomSheetModal>
		</View>
	)
}
