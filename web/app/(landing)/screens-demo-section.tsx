import { appName } from '@/shared/utils'
import Image from 'next/image'
import CatalogScreen from '../../public/screens/catalog-page.jpg'
import ReadingScreen from '../../public/screens/reading-page.jpg'

export const ScreensDemoSection = () => (
	<div>
		<div className='py-16'>
			<div
				id='catalog'
				className='items-center justify-between px-2 py-6 md:mx-auto md:flex md:w-2/3 md:px-0 md:py-16'>
				<div className='md:w-1/2'>
					<h1 className='text-xl md:text-3xl'>Free public-domain classics</h1>
					<p className='text-md mt-4 md:text-xl'>
						{appName} is free to use. The catalog is built from open-source,
						public-domain EPUB editions by Standard Ebooks, and you can add your
						own .epub files from your device.
					</p>
				</div>
				<div className='mt-4 md:mt-0 md:w-1/2'>
					<Image
						src={CatalogScreen}
						alt={'book'}
						width={270}
						height={250}
						className={
							'bg-foreground border-bordered  rounded-md border-2 md:ml-auto'
						}
					/>
				</div>
			</div>
		</div>
		<div className='py-16'>
			<div
				id='customization'
				className='items-center justify-between px-2 py-6 md:mx-auto md:flex md:w-2/3 md:px-0 md:py-16'>
				<div className='mt-4 md:mt-0 md:w-1/2'>
					<Image
						src={ReadingScreen}
						alt={'book'}
						width={270}
						height={250}
						className={
							'bg-foreground border-bordered mb-4 rounded-md border-2 md:mb-0 md:mr-auto'
						}
					/>
				</div>
				<div className='md:w-1/2'>
					<h1 className='text-xl md:text-3xl'>
						Themes, fonts and Focus Mode
					</h1>
					<p className='text-md mt-4 md:text-xl'>
						Customize the reader with 8 themes and 5 fonts, then switch on Focus
						Mode to read without distractions.
					</p>
				</div>
			</div>
		</div>
	</div>
)
