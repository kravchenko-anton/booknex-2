import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Color } from '@/shared/colors'
import { MoreHorizontal } from '@/shared/icons/react'
import { appName, mailLink } from '@/shared/utils'
import Link from 'next/link'

export const navigationLinks = [
	{ name: 'Home', href: '/' },
	{ name: 'About us', href: '/about-us' },
	{ name: 'Contact', href: mailLink }
]

export const Header = () => (
	<header className='flex h-12 items-center justify-between px-2 md:h-14 md:px-8'>
		<Link href='/' className='flex items-center gap-2'>
			<img src='/logo.png' width={32} height={32} alt={`${appName} logo`} />
			<span className='cursor-pointer text-2xl font-bold text-white'>
				{appName}
			</span>
		</Link>
		<nav aria-label='Main navigation'>
			<ul className='hidden items-center gap-4 md:flex'>
				{navigationLinks.map(link => (
					<li key={link.name}>
						<Link
							href={link.href}
							className='text-gray cursor-pointer transition-all duration-75 hover:text-white'>
							{link.name}
						</Link>
					</li>
				))}
			</ul>
			<div className='flex items-center justify-center md:hidden'>
				<DropdownMenu>
					<DropdownMenuTrigger
						aria-label='Open menu'
						className='focus-visible:outline-0'>
						<MoreHorizontal
							height={40}
							width={40}
							color={Color.white}
							className='bg-muted border-bordered rounded-md border-[1px] p-1.5'
						/>
					</DropdownMenuTrigger>
					<DropdownMenuContent align='end'>
						{navigationLinks.map(item => (
							<Link href={item.href} key={item.name}>
								<DropdownMenuItem>{item.name}</DropdownMenuItem>
							</Link>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</nav>
	</header>
)
