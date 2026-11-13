import api from '@/api'
import { useTypedNavigation, useTypedRoute } from '@/hooks'
import ReadingButton from '@/screens/book/reading-button'
import SaveButton from '@/screens/book/save-button'
import {
	AnimatedIcon,
	AnimatedPress,
	BookCard,
	Description,
	Flatlist,
	Image,
	Loader,
	ScrollLayout,
	Title
} from '@/ui'
import BannerList from '@/ui/book-lists/banner-list'
import { SvgButton } from '@/ui/svg-button/svg-button'
import { authorName } from '@/utils/author-name'
import { openExternalUrl } from '@/utils/linking'
import { trackEvent } from '@/utils/posthog'
import { shareBook } from '@/utils/share-text'
import { useQuery } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
import { minutesToTime } from '@/shared/helpers/time-converter'
import { QueryKeys } from '@/shared/utils/query-keys'
import { ArrowLeft, Share } from '@/shared/icons/react-native'
import { useEffect, useRef, type FC } from 'react'
import { View } from 'react-native'

const BOOK_SOURCE = {
	label: 'Standard Ebooks',
	url: 'https://standardebooks.org/'
} as const

const Book: FC = () => {
	const { params } = useTypedRoute<'Book'>()
	const { data: book } = useQuery({
		queryKey: QueryKeys.book.infoBySlug(params.slug),
		queryFn: () => api.book.infoBySlug(params.slug),
		select: data => data.data
	})

	const { navigate, goBack } = useTypedNavigation()
	const trackedBookSlugRef = useRef<string | null>(null)
	const resolvedSlug = book?.slug || params.slug
	const resolvedAuthor = book ? authorName(book.author) : undefined
	const resolvedGenres =
		book?.genres?.map(genre => genre.name).filter(Boolean) ?? []

	useEffect(() => {
		if (!book || trackedBookSlugRef.current === resolvedSlug) return
		trackedBookSlugRef.current = resolvedSlug
		trackEvent('book_viewed', {
			book_slug: resolvedSlug,
			book_title: book.title,
			book_author: resolvedAuthor,
			rating: book.rating,
			reading_time_minutes: book.readingTime,
			genres: resolvedGenres
		})
	}, [book, resolvedAuthor, resolvedGenres, resolvedSlug])

	if (!book) return <Loader />
	const slug = resolvedSlug
	return (
		<ScrollLayout>
			<View className='z-50 items-center justify-between overflow-hidden rounded-b-none rounded-t-2xl px-2 pb-4 pt-2'>
				<View className='mt-1 w-full flex-row items-start justify-between'>
					<AnimatedIcon
						variant='foreground'
						icon={ArrowLeft}
						size='sm'
						onPress={() => goBack()}
					/>
					<AnimatedIcon
						variant='foreground'
						icon={Share}
						size='sm'
						onPress={() => {
							trackEvent('book_shared', {
								book_slug: slug,
								book_title: book.title
							})
							void shareBook(book.title)
						}}
					/>
				</View>
				<Image
					url={book.picture}
					height={220}
					className='mx-auto -mt-5'
					width={150}
					style={{
						borderRadius: 8,
						borderWidth: 1,
						borderColor: Color.bordered
					}}
				/>
			</View>

			<View className='px-2 pt-2'>
				<View className='flex-grow flex-row items-center justify-between gap-2'>
					<Title size={'sm'} color={Color.gray} weight='semiBold'>
						{book.rating} Rating • {minutesToTime(book.readingTime)} read time
					</Title>
				</View>
				<Title numberOfLines={2} weight='semiBold' size={'xl'}>
					{book.title}
				</Title>
				<Title
					numberOfLines={1}
					color={Color.gray}
					weight='regular'
					size={'sm'}>
					{authorName(book.author)}
				</Title>
			</View>

			<View className='flex-row justify-between px-1 pt-4'>
				<ReadingButton
					slug={slug}
					bookTitle={book.title}
					author={resolvedAuthor}
					genres={resolvedGenres}
				/>
				<SaveButton slug={slug} bookTitle={book.title} />
			</View>
			<Title size='xl' weight='bold' className='mt-4 px-2'>
				What is it about?
			</Title>
			<Flatlist
				horizontal
				mt={10}
				data={book.genres}
				renderItem={({ item: genre }) => (
					<SvgButton
						altEmoji={genre.emoji}
						size='sm'
						svgUri={genre.icon}
						title={genre.name}
						onPress={() =>
							navigate('Genre', { slug: genre.id, name: genre.name })
						}
					/>
				)}
			/>

			<Description size={16} className='mt-2 px-2' weight='light'>
				{book.description}
			</Description>

			<View className='mt-4 px-2 pb-4'>
				<Title size='sm' color={Color.gray} weight='regular'>
					Source
				</Title>
				<AnimatedPress
					haptic='light'
					pressScale={0.97}
					pressTranslateY={0.5}
					accessibilityRole='link'
					accessibilityLabel={`Open ${BOOK_SOURCE.label}`}
					hitSlop={8}
					onPress={() =>
						openExternalUrl(BOOK_SOURCE.url, `Open ${BOOK_SOURCE.label}`)
					}
					className='mt-1 self-start'>
					<Title size='md' color={Color.primary} weight='semiBold'>
						{BOOK_SOURCE.label}
					</Title>
				</AnimatedPress>
			</View>

			<BannerList
				title='From the same author'
				data={book.fromSameAuthor}
				renderItem={({ item: book }) => (
					<BookCard
						size='md'
						image={{
							uri: book.picture
						}}
						onPress={() => navigate('Book', { slug: book.slug || book.id })}
					/>
				)}
			/>
		</ScrollLayout>
	)
}

export default Book
