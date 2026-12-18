import { ScreensDemoSection } from '@/app/(landing)/screens-demo-section'
import { ShowcaseSection } from '@/app/(landing)/showcase-section'
import { getPicksOfTheWeek } from '@/lib/catalog'
import { appStoreUrl } from '@/shared/app-store'
import { appName } from '@/shared/utils'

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
					<p className='mx-auto max-w-2xl text-sm md:text-xl'>
						{appName} is a free, offline-first mobile epub reader with
						public-domain classics and your own .epub files.
					</p>
					<a
						href={appStoreUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='mx-auto mt-5 block w-fit'>
						<img
							src='/app-store-badge.svg'
							alt='Download Booknext on the Apple App Store'
							className='h-11 w-auto'
						/>
					</a>
				</div>
			</div>

			<ShowcaseSection picksOfTheWeek={picksOfTheWeek} />
			<ScreensDemoSection />
		</div>
	)
}

export default Index
