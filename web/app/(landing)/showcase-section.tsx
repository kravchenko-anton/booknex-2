import { getFileUrl } from '@/shared/api-config'
import type { PickOfTheWeek } from '@/lib/catalog'
import Image from 'next/image'

export interface PicksOfWeekListProperties {
	picksOfTheWeek: PickOfTheWeek[]
}

export const ShowcaseSection = ({ picksOfTheWeek }: PicksOfWeekListProperties) => {
	if (!picksOfTheWeek?.length) return null

	return (
		<section className='w-full py-4' aria-labelledby='picks-of-the-week-heading'>
			<div className='mx-auto px-2 md:w-4/5 md:px-0'>
				<h2 id='picks-of-the-week-heading' className='mb-4 text-2xl'>
					Picks of the week
				</h2>
				<div
					id='picks-of-the-week'
					className='flex h-[240px] justify-between gap-5 overflow-x-auto px-2 pb-2'>
					{picksOfTheWeek.map(book => {
						const readableTitle = book.slug
							? `${book.slug.replace(/-/g, ' ')} cover on Booknext`
							: 'Featured public-domain book cover on Booknext'
						return (
							<Image
								key={book.slug || book.id || book.picture}
								src={getFileUrl(book.picture)}
								alt={readableTitle}
								className='bg-foreground border-bordered h-full rounded-md border-2'
								width={150}
								height={150}
							/>
						)
					})}
				</div>
			</div>
		</section>
	)
}
