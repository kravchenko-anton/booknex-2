import { appStoreUrl } from '@/shared/app-store'
import {
	appName,
	authorName,
	authorSiteUrl,
	getTimeDate,
	mailLink
} from '@/shared/utils'
import Link from 'next/link'

export const footerNavigationLinks = [
	{ name: 'About us', href: '/about-us', external: false },
	{ name: 'App Store', href: appStoreUrl, external: true },
	{ name: 'Contact', href: mailLink, external: false },
	{
		name: 'Privacy policy',
		href: '/privacy-policy',
		external: false
	},
	{
		name: 'Terms of service',
		href: '/terms-of-service',
		external: false
	}
]

export const Footer = () => (
	<footer className='bg-foreground px-2 py-6 text-white xl:min-h-36'>
		<div className='mx-auto w-full md:w-1/2'>
			<nav
				aria-label='Footer navigation'
				className='flex flex-wrap items-center gap-2'>
				{footerNavigationLinks.map(link =>
					link.external ? (
						<a
							href={link.href}
							target='_blank'
							rel='noopener noreferrer'
							className='text-gray mr-2 cursor-pointer transition-all duration-75 hover:text-white'
							key={link.name}>
							{link.name}
						</a>
					) : (
						<Link
							href={link.href}
							className='text-gray mr-2 cursor-pointer transition-all duration-75 hover:text-white'
							key={link.name}>
							{link.name}
						</Link>
					)
				)}
			</nav>
			<a
				href={appStoreUrl}
				target='_blank'
				rel='noopener noreferrer'
				className='mt-4 block w-fit'>
				<img
					src='/app-store-badge.svg'
					alt='Download Booknext on the Apple App Store'
					className='h-10 w-auto'
				/>
			</a>
			<p className='mt-4 text-sm'>
				© {getTimeDate().getFullYear()} {appName} · Built by{' '}
				<a
					href={authorSiteUrl}
					target='_blank'
					rel='noopener noreferrer'
					className='text-white underline underline-offset-4 transition-opacity hover:opacity-80'>
					{authorName}
				</a>
			</p>
		</div>
	</footer>
)
