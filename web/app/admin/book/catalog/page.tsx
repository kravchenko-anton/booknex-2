'use client'
import { BookCatalogTable } from '@/app/admin/book/catalog/book-catalog-table'
import api from '@/services/api'
import {
	validateNumberParameter,
	validateStringParameter
} from '@/utils/validate-parameter'
import { useQuery } from '@tanstack/react-query'
import { QueryKeys } from '@/shared/utils/query-keys'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

const Catalog = () => {
	const searchParams = useSearchParams()
	const searchTerm = validateStringParameter(searchParams.get('searchTerm'))
	const page = validateNumberParameter(searchParams.get('page'))
	const { data: books } = useQuery({
		queryKey: QueryKeys.book.catalog.action(searchTerm, page),
		queryFn: () => api.book.catalog(searchTerm, +page),
		select: data => data.data,
		// 1 hour
		staleTime: 1000 * 60 * 60
	})

	return <BookCatalogTable books={books} page={+page} searchTerm={searchTerm} />
}

const Page = () => (
	<Suspense>
		<Catalog />
	</Suspense>
)

export default Page
