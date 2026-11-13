import { authorName } from '@/utils/author-name'
import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import ManageRecommendationMenu from '@/screens/update-recommendation/manage-recommendation-menu'
import { AnimatedPress, BookCard, Flatlist, Loader, ScrollLayout, Title } from '@/ui'
import BannerList from '@/ui/book-lists/banner-list'
import Header from '@/ui/header/header'
import { SvgButton } from '@/ui/svg-button/svg-button'
import { haptics } from '@/utils/haptics'
import { useQuery } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
import type { FeaturedOutput } from '@/shared/api-client'
import { QueryKeys } from '@/shared/utils/query-keys'
import { Search } from '@/shared/icons/react-native'
import { useEffect } from 'react'
import { RefreshControl } from 'react-native'

const isGenreBooksRow = (
	row: unknown
): row is FeaturedOutput['booksBySelectedGenres'][number] =>
	!!row &&
	typeof row === 'object' &&
	!Array.isArray(row) &&
	'genre' in row &&
	!!(row as { genre?: unknown }).genre &&
	Array.isArray((row as { books?: unknown }).books)

const Featured = () => {
	const {
		data: featured,
		refetch,
		isSuccess
	} = useQuery({
		queryKey: QueryKeys.featured,
		queryFn: () => api.catalog.featured(),
		select: data => {
			const featured = data.data
			return {
				...featured,
				genres: (featured.genres ?? []).filter(Boolean),
				booksBySelectedGenres: (
					featured.booksBySelectedGenres ?? []
				).filter(isGenreBooksRow)
			}
		},
		staleTime: 1000 * 60 * 60 * 24
	})
	useEffect(() => {
		if (!isSuccess || !featured) return
		trackEvent('featured_catalog_loaded', {
			genres_count: featured.genres.length,
			recommended_rows_count: featured.booksBySelectedGenres.length,
			picks_count: featured.picksOfWeek?.length ?? 0
		})
		trackMetric('get-featured', 1, undefined, { skipPostHog: true })
	}, [featured, isSuccess])

	const { navigate } = useTypedNavigation()
	return (
		<>
			<Header.Head className='border-b-0 px-2 pb-2'>
				<Header.Logo />
				<AnimatedPress
					haptic='light'
					pressScale={0.96}
					pressTranslateY={1}
					accessibilityRole='button'
					accessibilityLabel='Search'
					hitSlop={6}
					onPress={() => navigate('Search')}
					className='bg-muted border-bordered flex-row items-center rounded-full border px-3 py-2'>
					<Search width={16} height={16} color={Color.gray} />
					<Title
						size='sm'
						weight='medium'
						color={Color.gray}
						className='ml-1.5'
						numberOfLines={1}>
						Search
					</Title>
				</AnimatedPress>
			</Header.Head>
			{featured ? (
				<ScrollLayout
					edges={['left', 'right']}
					refreshControl={
						<RefreshControl
							refreshing={false}
							tintColor={Color.white}
							onRefresh={() => {
								haptics.light()
								refetch()
							}}
						/>
					}>
					<BannerList
						title='Picks of the week'
						data={featured.picksOfWeek}
						renderItem={({ item: book }) => (
							<BookCard
								size='md'
								title={book.title}
								author={authorName(book.author)}
								image={{
									uri: book.picture
								}}
								onPress={() => navigate('Book', { slug: book.slug })}
							/>
						)}
					/>

					<Flatlist
						horizontal
						data={featured.genres}
						renderItem={({ item: genre }) => (
							<SvgButton
								size='md'
								altEmoji={genre.emoji}
								svgUri={genre.icon}
								title={genre.name}
								onPress={() =>
									navigate('Genre', {
										slug: genre.id,
										name: genre.name
									})
								}
							/>
						)}
					/>
					<BannerList
						horizontal
						mt={5}
						title='Best selling books'
						data={featured.bestSellingBooks}
						renderItem={({ item: book }) => (
							<BookCard
								size='md'
								title={book.title}
								author={authorName(book.author)}
								image={{
									uri: book.picture
								}}
								onPress={() => navigate('Book', { slug: book.slug })}
							/>
						)}
					/>
					<Flatlist
						horizontal
						title='New releases'
						data={featured.newReleases}
						renderItem={({ item: book }) => (
							<BookCard
								size='md'
								title={book.title}
								author={authorName(book.author)}
								image={{
									uri: book.picture
								}}
								onPress={() => navigate('Book', { slug: book.slug })}
							/>
						)}
					/>
					{(featured.booksBySelectedGenres ?? []).map(({ genre, books }) => (
						<BannerList
							key={genre.id}
							className='mb-4'
							title={genre.name}
							data={books}
							renderItem={({ item: book }) => (
								<BookCard
									title={book.title}
									author={authorName(book.author)}
									size='md'
									image={{
										uri: book.picture
									}}
									onPress={() => navigate('Book', { slug: book.slug })}
								/>
							)}
						/>
					))}

					{
						// TODO: сделать колекцию,жанры относительно фаворитных жанров
					}
					<ManageRecommendationMenu
						onManagePress={() => navigate('UpdateRecommendation')}
					/>
				</ScrollLayout>
			) : (
				<Loader />
			)}
		</>
	)
}

export default Featured
