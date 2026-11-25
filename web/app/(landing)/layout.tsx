// Import env need for zod validation all env set up
import { appStoreUrl } from '@/shared/app-store'
import { appName } from '@/shared/utils'
import type { ReactNode } from 'react'
import { Footer } from '@/app/(landing)/footer'
import { Header } from '@/app/(landing)/header'

const appStoreJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	name: appName,
	applicationCategory: 'BookApplication',
	operatingSystem: 'iOS',
	description: `${appName} is published on the Apple App Store.`,
	installUrl: appStoreUrl,
	downloadUrl: appStoreUrl,
	sameAs: appStoreUrl,
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'USD'
	},
	url: 'https://booknext.anton-kravchenko.com'
}

export const metadata = {
	title: appName,
	description: 'Mobile app for reading books'
}

const Layout = ({ children }: { children: ReactNode }) => (
	<div>
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: JSON.stringify(appStoreJsonLd) }}
		/>
		<Header />
	<section style={{
		minHeight: 'calc(100vh - 9rem - 3rem)'
	}}>
		{children}

	</section>
	<Footer/>
</div>

)

export default Layout
