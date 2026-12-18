import type { Metadata } from 'next'
import { appStoreUrl } from '@/shared/app-store'
import { appName } from '@/shared/utils'

export const metadata: Metadata = {
	title: 'Apple App Store',
	description: `Download ${appName} on the Apple App Store — free offline-first mobile epub reader with Focus Mode by Anton Kravchenko.`,
	alternates: {
		canonical: '/appstore'
	},
	robots: {
		index: true,
		follow: true
	}
}

const Page = () => (
	<div className='px-2 pt-8 md:mx-auto md:w-[40%] md:px-0'>
		<h1 className='text-2xl font-light md:text-3xl'>App Store</h1>
		<p className='text-md mt-4 font-light md:text-lg'>
			{appName} is published on the Apple App Store.
		</p>
		<p className='text-md mt-4 font-light md:text-lg'>
			<a
				href={appStoreUrl}
				className='text-primary underline underline-offset-4 hover:text-white'>
				{appStoreUrl}
			</a>
		</p>
	</div>
)

export default Page
