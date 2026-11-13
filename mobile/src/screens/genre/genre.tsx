import api from '@/api'
import { useTypedNavigation, useTypedRoute } from '@/hooks'
import { Loader, ScrollLayout } from '@/ui'
import CatalogList from '@/ui/book-lists/catalog-list'
import Header from '@/ui/header/header'
import { useQuery } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { trackEvent } from '@/utils/posthog'
import { useEffect, useRef } from 'react'

const Genre = () => {
	const { params } = useTypedRoute<'Genre'>()
	const { data: genre } = useQuery({
		queryKey: QueryKeys.genres.bySlug(params.slug),
		queryFn: () => api.genre.byId(params.slug),
		select: data => data.data
	})
	const { navigate } = useTypedNavigation()
	const trackedGenreRef = useRef<string | null>(null)

	useEffect(() => {
		if (!genre || trackedGenreRef.current === params.slug) return
		trackedGenreRef.current = params.slug
		trackEvent('genre_viewed', {
			genre_slug: params.slug,
			genre_name: genre.name || params.name,
			books_count: genre.books?.length ?? 0
		})
	}, [genre, params.name, params.slug])
	return (
		<>
			<Header.Head>
				<Header.BackWithTitle title={params.name} />
			</Header.Head>

			{genre ? (
				<ScrollLayout edges={['left', 'right']}>
					<CatalogList
						disabledScroll
						data={genre.books}
						onElementPress={slug => navigate('Book', { slug })}
					/>
				</ScrollLayout>
			) : (
				<Loader />
			)}
		</>
	)
}

export default Genre
