import {
	appName,
	authorName,
	mailLink,
	socialLinks
} from '@/shared/utils'
import type { Metadata } from 'next'
import Image from 'next/image'

const linkButtonClassName =
	'bg-foreground border-bordered inline-flex items-center justify-center rounded border px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-muted'

export const metadata: Metadata = {
	title: `About ${appName} & ${authorName}`,
	description: `Learn about ${appName}, an offline-first mobile epub reader on the Apple App Store built solo by ${authorName} (Software Engineer & Computer Science student at Adam Mickiewicz University in Poznań).`,
	alternates: {
		canonical: '/about-us'
	}
}

const Page = () => (
	<div className='mx-auto max-w-2xl px-4 pb-16 pt-8 md:px-0'>
		<h1 className='text-2xl font-semibold md:text-3xl'>About {appName}</h1>

		<h2 className='mb-2 mt-6 text-lg font-bold md:text-xl'>Our mission</h2>

		<p className='text-md font-light md:text-lg'>
			{appName} is built to make focused, offline-first reading effortless. It
			combines open-source public-domain epub classics from Standard Ebooks with
			private personal .epub uploads, customizable themes, and distraction-free
			Focus Mode.
		</p>

		<h2 className='mt-8 text-lg font-bold md:text-xl'>Creator</h2>
		<div className='flex flex-col gap-6 py-4 md:flex-row md:items-center'>
			<div className='shrink-0'>
				<Image
					src='/anton-kravchenko.jpg'
					alt={`${authorName} — Software Engineer and creator of ${appName}`}
					width={180}
					height={180}
					unoptimized
					className='border-bordered h-[180px] w-[180px] rounded-full border object-cover'
				/>
			</div>
			<div>
				<h3 className='mb-2 text-2xl font-semibold'>{authorName}</h3>
				<p className='text-md font-light'>
					Creator & Software Engineer behind {appName}. Computer Science student
					at Adam Mickiewicz University in Poznań, Poland, building and shipping
					full-stack and mobile products end to end.
				</p>
				<div className='mt-4 flex flex-wrap gap-2'>
					<a
						href={socialLinks.website}
						target='_blank'
						rel='noopener noreferrer'
						className={linkButtonClassName}>
						Website
					</a>
					<a
						href={socialLinks.linkedin}
						target='_blank'
						rel='noopener noreferrer'
						className={linkButtonClassName}>
						LinkedIn
					</a>
					<a
						href={socialLinks.github}
						target='_blank'
						rel='noopener noreferrer'
						className={linkButtonClassName}>
						GitHub
					</a>
					<a
						href={socialLinks.telegram}
						target='_blank'
						rel='noopener noreferrer'
						className={linkButtonClassName}>
						Telegram
					</a>
					<a href={mailLink} className={linkButtonClassName}>
						Email
					</a>
				</div>
			</div>
		</div>
	</div>
)

export default Page
