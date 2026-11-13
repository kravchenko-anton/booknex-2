import { getFileUrl } from '@/shared/api-config'
import type { PickOfTheWeek } from '@/lib/catalog'
import Image from 'next/image'

export interface PicksOfWeekListProperties {
	picksOfTheWeek: PickOfTheWeek[]
}

export const ShowcaseSection = ({ picksOfTheWeek }: PicksOfWeekListProperties) => (
	<div className='w-full py-4'>
		<div className=' mx-auto px-2 md:w-4/5 md:px-0'>
			<h1 className='mb-4 text-2xl'>Picks of the week</h1>
			<div
				id='picks of weeks'
				className='flex h-[240px] justify-between gap-5 overflow-y-scroll px-2 pb-2'>
				{picksOfTheWeek?.map(book => (
					<Image
						key={book.slug || book.id || book.picture}
						src={getFileUrl(book.picture)}
						alt='book'
						className='bg-foreground border-bordered h-full rounded-md border-2'
						width={150}
						height={150}
					/>
				))}
			</div>
		</div>
	</div>
)
