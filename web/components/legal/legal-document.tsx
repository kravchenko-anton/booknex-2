import Link from 'next/link'

export interface LegalLink {
	label: string
	href: string
	external?: boolean
}

export interface LegalKeyValueRow {
	label: string
	detail: string
	meta?: string
	href?: string
}

export type LegalBlock =
	| {
			type: 'paragraph'
			text: string
			lead?: string
	  }
	| {
			type: 'list'
			items: Array<{
				title?: string
				text: string
			}>
	  }
	| {
			type: 'rows'
			items: LegalKeyValueRow[]
	  }
	| {
			type: 'quote'
			label: string
			quote: string
			attribution: string
			link?: LegalLink
	  }
	| {
			type: 'note'
			title: string
			text: string
	  }

export interface LegalSection {
	id: string
	title: string
	blocks: LegalBlock[]
}

export interface LegalDocumentProps {
	eyebrow: string
	title: string
	summary: string
	effectiveDate: string
	lastUpdated: string
	highlights: Array<{
		label: string
		value: string
	}>
	crossLink: {
		prompt: string
		label: string
		href: string
	}
	sections: LegalSection[]
	contactEmail: string
	mailtoHref: string
}

function renderActionLink(link: LegalLink) {
	const className =
		'inline-block text-sm text-primary hover:text-white underline underline-offset-4 transition-colors'

	if (link.external) {
		return (
			<a
				href={link.href}
				target='_blank'
				rel='noopener noreferrer'
				className={className}
			>
				{link.label}
			</a>
		)
	}

	return (
		<Link href={link.href} className={className}>
			{link.label}
		</Link>
	)
}

function renderBlock(block: LegalBlock, key: string) {
	switch (block.type) {
		case 'paragraph':
			return (
				<p
					key={key}
					className='text-sm sm:text-base leading-relaxed text-gray font-normal'
				>
					{block.lead ? (
						<>
							<strong className='text-white font-semibold'>
								{block.lead}{' '}
							</strong>
							{block.text}
						</>
					) : (
						block.text
					)}
				</p>
			)

		case 'list':
			return (
				<ul key={key} className='space-y-2.5 pl-4 border-l border-bordered'>
					{block.items.map((item, idx) => (
						<li
							key={`${key}-item-${idx}`}
							className='text-sm sm:text-base leading-relaxed text-gray font-normal'
						>
							{item.title ? (
								<>
									<strong className='text-white font-medium'>
										{item.title}:{' '}
									</strong>
									{item.text}
								</>
							) : (
								item.text
							)}
						</li>
					))}
				</ul>
			)

		case 'rows':
			return (
				<div
					key={key}
					className='rounded-md border border-bordered bg-foreground divide-y divide-bordered'
				>
					{block.items.map((row, idx) => (
						<div key={`${key}-row-${idx}`} className='p-4 space-y-1.5'>
							<div className='flex flex-wrap items-baseline justify-between gap-2'>
								<span className='text-sm font-medium text-white'>
									{row.label}
								</span>
								{row.meta ? (
									<span className='text-xs text-gray font-normal'>
										{row.meta}
									</span>
								) : null}
							</div>
							<p className='text-sm leading-relaxed text-gray font-normal'>
								{row.detail}
							</p>
							{row.href ? (
								<div className='pt-1'>
									<a
										href={row.href}
										target='_blank'
										rel='noopener noreferrer'
										className='text-xs text-primary hover:text-white underline underline-offset-4 transition-colors'
									>
										{row.href}
									</a>
								</div>
							) : null}
						</div>
					))}
				</div>
			)

		case 'quote':
			return (
				<blockquote
					key={key}
					className='rounded-md border border-bordered bg-foreground p-4 sm:p-5 space-y-2.5'
				>
					<p className='text-xs uppercase tracking-wider text-primary font-semibold'>
						{block.label}
					</p>
					<p className='text-sm sm:text-base leading-relaxed text-white font-normal'>
						{`\u201C${block.quote}\u201D`}
					</p>
					<footer className='flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-gray'>
						<span>{block.attribution}</span>
						{block.link ? renderActionLink(block.link) : null}
					</footer>
				</blockquote>
			)

		case 'note':
			return (
				<div
					key={key}
					className='rounded-md border border-bordered bg-muted p-4 space-y-1'
				>
					<p className='text-sm font-semibold text-white'>{block.title}</p>
					<p className='text-sm leading-relaxed text-gray font-normal'>
						{block.text}
					</p>
				</div>
			)
	}
}

/**
 * Renders a minimalist, canonical legal document page with summary metadata,
 * quick section navigation, structured content blocks, and contact footer.
 */
export function LegalDocument({
	eyebrow,
	title,
	summary,
	effectiveDate,
	lastUpdated,
	highlights,
	crossLink,
	sections,
	contactEmail,
	mailtoHref
}: LegalDocumentProps) {
	return (
		<main className='mx-auto w-full max-w-3xl px-4 py-10 sm:py-14 space-y-10'>
			<header className='space-y-5 border-b border-bordered pb-8'>
				<div className='flex flex-wrap items-center justify-between gap-2'>
					<span className='text-xs uppercase tracking-widest text-primary font-semibold'>
						{eyebrow}
					</span>
					<span className='text-xs text-gray font-normal'>
						Effective {effectiveDate} · Updated {lastUpdated}
					</span>
				</div>

				<div className='space-y-3'>
					<h1 className='text-3xl sm:text-4xl font-semibold tracking-tight text-white'>
						{title}
					</h1>
					<p className='text-sm sm:text-base leading-relaxed text-gray font-normal'>
						{summary}
					</p>
				</div>

				<dl className='grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2'>
					{highlights.map((item) => (
						<div
							key={item.label}
							className='rounded-md border border-bordered bg-foreground px-3.5 py-3 space-y-1'
						>
							<dt className='text-xs text-gray font-normal'>{item.label}</dt>
							<dd className='text-sm font-medium text-white'>{item.value}</dd>
						</div>
					))}
				</dl>

				<p className='text-xs sm:text-sm text-gray font-normal'>
					{crossLink.prompt}{' '}
					<Link
						href={crossLink.href}
						className='text-primary hover:text-white underline underline-offset-4 transition-colors'
					>
						{crossLink.label}
					</Link>
				</p>
			</header>

			<nav aria-label='Document sections' className='space-y-2.5'>
				<p className='text-xs uppercase tracking-widest text-gray font-semibold'>
					Contents
				</p>
				<ol className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm'>
					{sections.map((section, index) => (
						<li key={section.id} className='font-normal'>
							<a
								href={`#${section.id}`}
								className='inline-flex items-baseline gap-2 text-gray hover:text-white transition-colors'
							>
								<span className='text-xs tabular-nums text-primary'>
									{String(index + 1).padStart(2, '0')}
								</span>
								<span>{section.title}</span>
							</a>
						</li>
					))}
				</ol>
			</nav>

			<article className='divide-y divide-bordered border-t border-bordered'>
				{sections.map((section, index) => (
					<section
						key={section.id}
						id={section.id}
						className='py-8 space-y-4 scroll-mt-20'
					>
						<div className='flex items-baseline gap-3'>
							<span className='text-xs font-semibold tabular-nums text-primary'>
								{String(index + 1).padStart(2, '0')}
							</span>
							<h2 className='text-lg sm:text-xl font-semibold text-white'>
								{section.title}
							</h2>
						</div>

						<div className='space-y-4'>
							{section.blocks.map((block, blockIndex) =>
								renderBlock(block, `${section.id}-${blockIndex}`)
							)}
						</div>
					</section>
				))}
			</article>

			<footer className='rounded-md border border-bordered bg-foreground p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
				<div className='space-y-1'>
					<p className='text-sm font-medium text-white'>
						Questions or legal requests?
					</p>
					<p className='text-xs sm:text-sm text-gray font-normal'>
						Contact Booknext support directly and we will respond as soon as
						possible.
					</p>
				</div>
				<a
					href={mailtoHref}
					className='inline-flex items-center justify-center rounded-md border border-bordered bg-muted px-4 py-2 text-sm font-medium text-white hover:border-primary transition-colors shrink-0'
				>
					{contactEmail}
				</a>
			</footer>
		</main>
	)
}
