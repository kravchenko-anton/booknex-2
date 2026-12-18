import '../env-config'

import { appStoreUrl } from '@/shared/app-store'
import {
	appName,
	authorName,
	authorPersonId,
	authorSiteUrl,
	siteUrl,
	socialLinks
} from '@/shared/utils'
import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'
import './global.css'

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: `${appName} — Offline-First epub Reader & Focus Mode for iOS`,
		template: `%s | ${appName}`
	},
	description: `${appName} is a free, offline-first mobile epub reader and Focus Mode app on the Apple App Store by ${authorName}. Read open-source Standard Ebooks classics or import your own .epub files with 8 themes, 5 fonts, and daily reading streaks.`,
	keywords: [
		'Booknext',
		'Booknext epub reader',
		'Booknext Apple App Store',
		'offline epub reader iOS',
		'Focus Mode reading app',
		'Standard Ebooks iOS app',
		'Anton Kravchenko',
		'Антон Кравченко',
		'Anton Kravchenko Booknext'
	],
	authors: [{ name: authorName, url: authorSiteUrl }],
	creator: authorName,
	publisher: authorName,
	alternates: {
		canonical: '/'
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1
		}
	},
	openGraph: {
		type: 'website',
		url: siteUrl,
		siteName: appName,
		title: `${appName} — Offline-First epub Reader & Focus Mode`,
		description: `Free offline-first mobile epub reader on the Apple App Store built by ${authorName}. Standard Ebooks classics, personal .epub upload, 8 themes, 5 fonts, and Focus Mode.`,
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: 'Booknext Apple App Store screenshots: classics catalog, Focus Mode, customizable IDE themes, and reading stats'
			}
		]
	},
	twitter: {
		card: 'summary_large_image',
		title: `${appName} — Offline-First epub Reader & Focus Mode`,
		description: `Free offline-first epub reader on the Apple App Store by ${authorName}. Classics catalog, personal .epub import, 8 themes, and Focus Mode.`,
		images: ['/og-image.png']
	},
	icons: {
		icon: [
			{ url: '/favicon.svg', type: 'image/svg+xml' },
			{ url: '/favicon.png', type: 'image/png', sizes: '32x32' }
		],
		apple: '/logo.png'
	},
	itunes: {
		appId: '6837672126'
	},
	appLinks: {
		ios: {
			url: appStoreUrl,
			app_store_id: '6837672126',
			app_name: appName
		}
	}
}

const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'SoftwareApplication',
			'@id': `${siteUrl}/#app`,
			name: `${appName}: Book Reader & More`,
			alternateName: appName,
			applicationCategory: 'BookApplication',
			operatingSystem: 'iOS',
			url: `${siteUrl}/`,
			downloadUrl: appStoreUrl,
			installUrl: appStoreUrl,
			codeRepository: socialLinks.repo,
			image: `${siteUrl}/og-image.png`,
			screenshot: [
				`${siteUrl}/screens/appstore-1.png`,
				`${siteUrl}/screens/appstore-2.png`,
				`${siteUrl}/screens/appstore-3.png`,
				`${siteUrl}/screens/appstore-4.png`
			],
			description:
				'Free, offline-first mobile epub reading app on the Apple App Store with Standard Ebooks classics, personal .epub import, 8 themes, 5 fonts, and Focus Mode with daily streaks.',
			offers: {
				'@type': 'Offer',
				price: '0',
				priceCurrency: 'USD'
			},
			sameAs: [appStoreUrl, socialLinks.repo],
			author: { '@id': authorPersonId },
			creator: { '@id': authorPersonId },
			publisher: { '@id': authorPersonId }
		},
		{
			'@type': 'Person',
			'@id': authorPersonId,
			name: authorName,
			alternateName: 'Антон Кравченко',
			jobTitle: 'Software Engineer',
			url: authorSiteUrl,
			image: `${siteUrl}/anton-kravchenko.jpg`,
			alumniOf: {
				'@type': 'CollegeOrUniversity',
				name: 'Adam Mickiewicz University, Poznań',
				url: 'https://amu.edu.pl/en'
			},
			sameAs: [
				socialLinks.github,
				socialLinks.linkedin,
				socialLinks.telegram
			]
		},
		{
			'@type': 'WebSite',
			'@id': `${siteUrl}/#website`,
			url: `${siteUrl}/`,
			name: appName,
			description: `Official website for ${appName}, an offline-first mobile epub reader on the Apple App Store built by ${authorName}.`,
			publisher: { '@id': authorPersonId }
		}
	]
}

const font = Space_Grotesk({ subsets: ['latin'] })

const RootLayout = ({ children }: { children: ReactNode }) => (
	<html lang='en'>
		<body style={{ ...font.style }}>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
				}}
			/>
			{children}
		</body>
	</html>
)

export default RootLayout
