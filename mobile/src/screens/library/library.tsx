import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import { ReadingList } from '@/screens/library/reading-list'
import { UploadBookCard } from '@/screens/library/upload-book-card'
import { useLibraryWithSync } from '@/screens/library/useLibraryWithSync'
import { useUploadEpub } from '@/screens/library/useUploadEpub'
import { prefetchEbook } from '@/screens/reader/functions/load-ebook'
import { AnimatedPress, BookCard, Flatlist, Image, Loader, ScrollLayout, Title } from '@/ui'
import { AnimatedView } from '@/ui/animated-components'
import Header from '@/ui/header/header'
import NothingFount from '@/ui/nothing-fount'
import { authorName } from '@/utils/author-name'
import { haptics } from '@/utils/haptics'
import { useNetInfo } from '@react-native-community/netinfo'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
import { Plus } from '@/shared/icons/react-native'
import { QueryKeys } from '@/shared/utils/query-keys'
import { useEffect } from 'react'
import { ActivityIndicator, RefreshControl, View } from 'react-native'
import { FadeIn } from 'react-native-reanimated'

const Library = () => {
	const { navigate } = useTypedNavigation()
	const queryClient = useQueryClient()
	const { isConnected } = useNetInfo()
	const { library, refetch, readingList } = useLibraryWithSync()
	const { pickAndUpload, isUploading } = useUploadEpub()
	const topReadingSlug = readingList[0]?.slug

	useEffect(() => {
		if (!topReadingSlug || isConnected === false) return
		const timer = setTimeout(() => {
			void prefetchEbook(queryClient, topReadingSlug)
		}, 350)
		return () => clearTimeout(timer)
	}, [isConnected, queryClient, topReadingSlug])
	const { data: userReactionsList = [], refetch: userReactionsListRefetch } =
		useQuery({
			queryKey: QueryKeys.reaction.list,
			queryFn: () => api.reaction.reactionList(),
			select: data => data.data,
			staleTime: 0,
			refetchOnMount: true,
			refetchOnWindowFocus: true
		})

	const isEmpty =
		(library?.readingBooks?.length ?? 0) === 0 &&
		(library?.savedBooks?.length ?? 0) === 0 &&
		(library?.finishedBooks?.length ?? 0) === 0

	const refreshControl = (
		<RefreshControl
			refreshing={false}
			tintColor={Color.white}
			colors={[Color.white]}
			progressBackgroundColor={Color.transparent}
			onRefresh={() => {
				haptics.light()
				refetch()
				userReactionsListRefetch()
			}}
		/>
	)

	return (
		<>
			<Header.Head>
				<Header.BackWithTitle title='Library' />
				{isUploading ? (
					<ActivityIndicator color={Color.white} className='mr-3' />
				) : (
					<Header.Icon
						icon={Plus}
						className='px-3'
						onPress={pickAndUpload}
					/>
				)}
			</Header.Head>

			{library ? (
				isEmpty ? (
					<ScrollLayout
						edges={['left', 'right']}
						contentContainerStyle={{
							flexGrow: 1,
							justifyContent: 'center'
						}}
						refreshControl={refreshControl}>
						<NothingFount
							className='mt-0 flex-none px-4'
							text={
								'You haven’t saved any books yet.\n' +
								'Upload an EPUB or find something in the catalog.'
							}
						/>
						<UploadBookCard
							isUploading={isUploading}
							onPress={pickAndUpload}
						/>
					</ScrollLayout>
				) : (
					<ScrollLayout
						edges={['left', 'right']}
						refreshControl={refreshControl}>
						<ReadingList data={readingList} navigate={navigate} />
						<Flatlist
							horizontal
							title='Saved to read'
							data={library.savedBooks}
							renderItem={({ item: book }) => (
								<BookCard
									size='sm'
									title={book.title}
									image={{ uri: book.picture }}
									author={authorName(book.author)}
									onPress={() =>
										navigate('Book', { slug: book.slug || book.id })
									}
								/>
							)}
						/>
						<Flatlist
							horizontal
							mt={5}
							className='mb-4'
							title='Finished'
							data={library.finishedBooks}
							renderItem={({ item: book }) => (
								<BookCard
									size='sm'
									title={book.title}
									image={{ uri: book.picture }}
									author={authorName(book.author)}
									onPress={() =>
										navigate('Book', { slug: book.slug || book.id })
									}
								/>
							)}
						/>
						<View className='mx-2'>
							<Flatlist
								mt={5}
								className='mb-4'
								title='Reactions'
								scrollEnabled={false}
								data={userReactionsList.filter(Boolean)}
								renderItem={({ item: reaction, index }) => (
									<AnimatedView entering={FadeIn.duration(1000).delay(100 * index)}>
										<AnimatedPress
											haptic='light'
											pressScale={0.98}
											pressTranslateY={1}
											className='bg-foreground border-muted flex-row justify-between rounded-lg border-2 px-2 py-1'
											onPress={() =>
												navigate('Reactions', { slug: reaction.slug })
											}>
											<View className='border-bordered rounded-lg border-[1px]'>
												<Image url={reaction.picture} height={74} width={50} />
											</View>

											<View className='ml-2 w-2/3 '>
												<Title
													numberOfLines={2}
													color={Color.white}
													weight='medium'
													size={'lg'}>
													{reaction.title}
												</Title>
												<Title
													numberOfLines={1}
													weight='regular'
													size={'md'}
													color={Color.gray}>
													{reaction.author}
												</Title>
											</View>

											<View className='flex-row  items-center justify-between'>
												<View className='bg-bordered h-[40px] w-[40px] flex-row items-center justify-center rounded-full'>
													<Title
														size='xl'
														weight='bold'
														numberOfLines={1}
														color={Color.white}>
														{reaction.count}
													</Title>
												</View>
											</View>
										</AnimatedPress>
									</AnimatedView>
								)}
							/>
						</View>
						<UploadBookCard
							isUploading={isUploading}
							onPress={pickAndUpload}
						/>
					</ScrollLayout>
				)
			) : (
				<Loader />
			)}
		</>
	)
}

export default Library
