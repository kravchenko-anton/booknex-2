import { appName } from '@/shared/utils'
import Image from 'next/image'

export const ScreensDemoSection = () => (
	<div>
		<section className='py-12 md:py-16'>
			<div
				id='catalog'
				className='items-center justify-between gap-8 px-4 py-6 md:mx-auto md:flex md:w-2/3 md:px-0 md:py-12'>
				<div className='md:w-1/2'>
					<h2 className='text-xl md:text-3xl'>Free public-domain classics</h2>
					<p className='text-md mt-4 md:text-xl'>
						{appName} is free to use. The catalog is built from open-source,
						public-domain epub editions by Standard Ebooks, and you can import
						your own .epub files from your device for 100% offline reading.
					</p>
				</div>
				<div className='mt-6 md:mt-0 md:w-1/2'>
					<Image
						src='/screens/appstore-1.png'
						alt='Booknext App Store catalog showing free public-domain epub classics'
						width={300}
						height={650}
						unoptimized
						className='bg-foreground border-bordered mx-auto w-[260px] rounded-md border-2 md:ml-auto md:mr-0'
					/>
				</div>
			</div>
		</section>
		<section className='py-12 md:py-16'>
			<div
				id='customization'
				className='items-center justify-between gap-8 px-4 py-6 md:mx-auto md:flex md:w-2/3 md:px-0 md:py-12'>
				<div className='order-2 mt-6 md:order-1 md:mt-0 md:w-1/2'>
					<Image
						src='/screens/appstore-3.png'
						alt='Booknext epub reader customization with 8 IDE themes and 5 fonts'
						width={300}
						height={650}
						unoptimized
						className='bg-foreground border-bordered mx-auto w-[260px] rounded-md border-2 md:ml-0 md:mr-auto'
					/>
				</div>
				<div className='order-1 md:order-2 md:w-1/2'>
					<h2 className='text-xl md:text-3xl'>
						Themes, fonts and Focus Mode
					</h2>
					<p className='text-md mt-4 md:text-xl'>
						Customize every page like your favorite IDE with 8 themes and 5
						fonts, then switch on Focus Mode to track daily reading goals and
						streaks without distractions.
					</p>
				</div>
			</div>
		</section>
		<section className='py-12 md:py-16'>
			<div
				id='focus-stats'
				className='items-center justify-between gap-8 px-4 py-6 md:mx-auto md:flex md:w-2/3 md:px-0 md:py-12'>
				<div className='md:w-1/2'>
					<h2 className='text-xl md:text-3xl'>
						Focus Mode and reading stats
					</h2>
					<p className='text-md mt-4 md:text-xl'>
						Set a daily focus goal, read with calibrated auto-scroll, and see
						your streaks and focus ratio across today, this week, and all time.
					</p>
				</div>
				<div className='mt-6 md:mt-0 md:w-1/2'>
					<Image
						src='/screens/appstore-4.png'
						alt='Booknext Focus Mode daily goal, reading streak, and focus percentage statistics'
						width={300}
						height={650}
						unoptimized
						className='bg-foreground border-bordered mx-auto w-[260px] rounded-md border-2 md:ml-auto md:mr-0'
					/>
				</div>
			</div>
		</section>
	</div>
)
