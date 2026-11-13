import { ScreensDemoSection } from '@/app/(landing)/screens-demo-section'
import { ShowcaseSection } from '@/app/(landing)/showcase-section'
import { Button } from '@/components/ui'
import { getPicksOfTheWeek } from '@/lib/catalog'
import { appName, installAppLink } from '@/shared/utils'
import Link from 'next/link'

export const revalidate = 3600

const Index = async () => {
	const picksOfTheWeek = await getPicksOfTheWeek()
	return (
		<div>
			<div
				className='bg-foreground flex h-[60vh] items-center justify-center p-4 text-center'
				id='main'>
				<div>
					<h1 className='mb-4 line-clamp-2 text-2xl md:text-4xl'>
						The easiest way to enjoy books
					</h1>
					<p className='text-sm md:text-xl'>
						{appName} is a free, focused mobile reading app with public-domain
						classics and your own EPUB files.
					</p>
					<Link href={installAppLink}>
						<Button variant='primary' className='mx-auto mt-4' size={'md'}>
							Download now
						</Button>
					</Link>
				</div>
			</div>

			<ShowcaseSection picksOfTheWeek={picksOfTheWeek} />
			<ScreensDemoSection />
		</div>
	)
}

export default Index
