import type { Metadata } from 'next'
import { appName } from '@/shared/utils'

export const metadata: Metadata = {
	title: `App Store — ${appName}`,
	description: `${appName} was shared as an APK before the App Store listing. The listing is under review and will be updated after the official release.`
}

const Page = () => (
	<div className='px-2 pt-8 md:mx-auto md:w-[40%] md:px-0'>
		<h1 className='text-2xl font-light md:text-3xl'>App Store</h1>
		<p className='text-md mt-4 font-light md:text-lg'>
			{appName} was previously shared with friends as a regular APK file. Most
			people used the app that way, and updates were installed from that same
			APK.
		</p>
		<p className='text-md mt-4 font-light md:text-lg'>
			The app is now submitted to the App Store and is under review. This status
			will be updated once it is officially released.
		</p>
	</div>
)

export default Page
