import type { Metadata } from 'next'
import {
	LegalDocument,
	type LegalSection
} from '@/components/legal/legal-document'
import { appName, mailLink } from '@/shared/utils'

const CONTACT_EMAIL = 'antkra3@st.amu.edu.pl'
const EFFECTIVE_DATE = 'November 13, 2026'

export const metadata: Metadata = {
	title: `Terms of Service — ${appName}`,
	description: `Terms of Service, Apple App Store EULA terms, open-source Standard Ebooks EPUB licensing, personal EPUB uploads, and how to use ${appName}.`
}

const sections: LegalSection[] = [
	{
		id: 'acceptance',
		title: 'Acceptance of Terms and Eligibility',
		blocks: [
			{
				type: 'paragraph',
				text: `These Terms of Service ("Terms") form a binding agreement between you and independent developer Anton Kravchenko ("Booknex", "Developer", "we", "us") governing your access to and use of the ${appName} mobile application (com.booknex.app) and website (https://booknext.anton-kravchenko.com).`
			},
			{
				type: 'paragraph',
				text: `By signing in to or using ${appName}, you agree to these Terms and acknowledge our Privacy Policy. You must be at least 13 years old (or the minimum digital consent age required in your country, with parental authorization where required) to use ${appName}.`
			}
		]
	},
	{
		id: 'how-to-use',
		title: `How to Use ${appName}`,
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} is designed to help you read calmly, stay focused, and keep track of your books without visual clutter:`
			},
			{
				type: 'list',
				items: [
					{
						title: '1. Sign In',
						text: 'Authenticate with Google Sign-In or Sign in with Apple (on iOS, with optional Hide My Email privacy relay) to sync your shelves, reading history, highlights, and uploaded books.'
					},
					{
						title: '2. Discover and Organize Books',
						text: 'Browse featured picks, curated genres, and catalog search results, and organize titles across your Reading, Saved, Finished, and Reactions shelves.'
					},
					{
						title: '3. Customize Your EPUB Reader',
						text: "Adjust typography (Fira Sans, Open Sans, Poppins, PT Serif, or Roboto), font size (10 to 30), line height (1.3, 1.5, or 1.8), horizontal margins, haptic feedback, and eight visual themes (Dark, Light, Sepia, Tokyo night, Kanagawa, Nord, Gruvbox, and Dracula's Castle), with local offline caching for uninterrupted reading."
					},
					{
						title: '4. Read in Focus Mode and Track Goals',
						text: 'Toggle Focus Mode inside the reader for distraction-free calibrated auto-scrolling (adjustable from 0.5x to 3.0x around a 215 words-per-minute baseline), set daily goals (10 to 180 minutes), and track streaks alongside your Today, Weekly, and All-Time Focus Ratio. Only active Focus Mode reading time counts toward book progress, daily goals, and reading streaks, while total time in a book stays tracked to compute your focus percentage.'
					},
					{
						title: '5. Highlight, Translate, and Reflect',
						text: 'Select any passage to save highlights and reactions, jump back to key quotes, share excerpts via your system share sheet, request on-demand snippet translation, and finish books with a 1-to-5 rating, tags, and optional personal impressions.'
					}
				]
			}
		]
	},
	{
		id: 'standard-ebooks',
		title: 'Open-Source EPUB Catalog and Standard Ebooks License',
		blocks: [
			{
				type: 'paragraph',
				text: `All built-in catalog books provided inside ${appName} are open-source, DRM-free EPUB ebooks sourced from Standard Ebooks (https://standardebooks.org/). Each catalog title credits Standard Ebooks and preserves source provenance.`
			},
			{
				type: 'paragraph',
				text: 'Standard Ebooks produces carefully typeset digital editions built from underlying literary texts and cover artwork believed to be in the United States public domain (generally works published before January 1, 1931), and releases its own editorial markup, typography, and cover designs worldwide under the CC0 1.0 Universal Public Domain Dedication:'
			},
			{
				type: 'quote',
				label: 'Verbatim License Notice · Standard Ebooks (standardebooks.org)',
				quote:
					'Content produced by or for Standard Ebooks L3C is dedicated to the public domain via the CC0 1.0 Universal Public Domain Dedication. Content not produced by or for Standard Ebooks L3C but displayed on this website may be subject to copyright.',
				attribution: 'Source: Standard Ebooks · CC0 1.0 Universal',
				link: {
					label: 'CC0 1.0 Public Domain Dedication',
					href: 'https://creativecommons.org/publicdomain/zero/1.0/',
					external: true
				}
			},
			{
				type: 'paragraph',
				text: `Under CC0 1.0 Universal, Standard Ebooks waives copyright and related rights in its own work to the fullest extent permitted by law, enabling DRM-free distribution and reading inside applications such as ${appName} without royalties or permission fees. However, copyright duration varies by country: a work in the U.S. public domain may still be protected by copyright in some non-U.S. jurisdictions. You are responsible for ensuring that reading or downloading any public-domain edition complies with the copyright laws of your country.`
			}
		]
	},
	{
		id: 'personal-uploads',
		title: 'Personal EPUB Document Uploads',
		blocks: [
			{
				type: 'paragraph',
				text: `In addition to the open-source Standard Ebooks catalog, ${appName} lets you upload and read your own .epub books by choosing a file directly from your device document picker (maximum 50 MB per file).`
			},
			{
				type: 'list',
				items: [
					{
						title: 'Private Storage',
						text: 'Uploaded EPUBs are parsed into readable chapters, cached locally on your device, and stored privately under your account (isPublic: false). Your uploaded books are never added to the public catalog or exposed to other Booknex users.'
					},
					{
						title: 'Your Copyright Responsibility',
						text: 'You represent and warrant that you own the copyright or hold valid legal authorization or license for every EPUB document you upload to Booknex. Booknex acts solely as a private technical reader/storage host for your chosen files and reserves the right to remove any file upon valid copyright or legal notice.'
					},
					{
						title: 'Personal Backups',
						text: 'Keep original copies of your personal EPUB documents on your own device or external storage; Booknex is not a guaranteed archival backup service.'
					}
				]
			}
		]
	},
	{
		id: 'acceptable-use',
		title: 'Acceptable Use and Prohibited Conduct',
		blocks: [
			{
				type: 'paragraph',
				text: 'You agree not to misuse Booknex or interfere with other users or infrastructure. Specifically, you must not:'
			},
			{
				type: 'list',
				items: [
					{
						text: 'Upload corrupted, malicious, executable, or copyright-infringing files disguised as EPUB documents.'
					},
					{
						text: 'Attempt to bypass authentication, access another account’s private uploaded books, scrape APIs, or probe backend vulnerabilities.'
					},
					{
						text: 'Post unlawful, harassing, defamatory, or infringing text inside book impressions or abuse translation endpoints via automated scraping.'
					},
					{
						text: 'Reverse-engineer, decompile, or redistribute Booknex proprietary application code or branding except as permitted by law or open-source licenses.'
					}
				]
			}
		]
	},
	{
		id: 'pricing-availability',
		title: 'Free Access, Optional Donations, and Service Changes',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} currently provides its core reading, Focus Mode, open-source catalog, and personal EPUB upload features free of charge. External links in Settings to the community Telegram group (https://t.me/boknex) or voluntary Boosty donation page (https://boosty.to/booknex-app/donate) are completely optional and do not create a subscription obligation.`
			},
			{
				type: 'paragraph',
				text: 'We may modify, update, pause, or discontinue individual features (including over-the-air updates or backend integrations) from time to time to maintain security, reliability, or platform compliance.'
			}
		]
	},
	{
		id: 'intellectual-property',
		title: 'Intellectual Property Rights',
		blocks: [
			{
				type: 'paragraph',
				text: `The ${appName} mobile software, web interface, trademarks, layout, and original code remain the property of Anton Kravchenko (subject to included open-source library licenses). Public-domain literary works and Standard Ebooks editions remain governed by CC0 1.0 Universal and applicable public-domain status.`
			},
			{
				type: 'paragraph',
				text: 'You retain all rights you hold in your personal EPUB uploads, highlights, reactions, and book impressions. You grant Booknex only a limited, non-exclusive license to process, store, transmit, and display those materials solely as necessary to provide the service to you.'
			}
		]
	},
	{
		id: 'apple-eula',
		title: 'Apple App Store Terms (End-User License Agreement)',
		blocks: [
			{
				type: 'paragraph',
				text: `If you download or use ${appName} on an Apple-branded iOS device via the Apple App Store, the following mandatory terms apply and govern in the event of any conflict with general provisions above:`
			},
			{
				type: 'rows',
				items: [
					{
						label: '1. Acknowledgement',
						detail:
							'These Terms are concluded solely between you and Anton Kravchenko / Booknex ("Developer"), and not with Apple Inc. ("Apple"). Developer, not Apple, is solely responsible for the licensed Booknex application and its content.'
					},
					{
						label: '2. Scope of License',
						detail:
							'Developer grants you a non-transferable, non-exclusive, revocable license to use Booknex on any Apple-branded products that you own or control, as permitted by the Usage Rules set forth in the Apple Media Services Terms and Conditions, except that Booknex may be accessed and used by other accounts associated with you via Family Sharing or volume purchasing where applicable.'
					},
					{
						label: '3. Maintenance and Support',
						detail:
							'Developer is solely responsible for providing any maintenance and support services with respect to Booknex as specified in these Terms or as required under applicable law. You and Developer acknowledge that Apple has no obligation whatsoever to furnish any maintenance and support services with respect to Booknex.'
					},
					{
						label: '4. Warranty',
						detail:
							'Booknex is provided on an "as is" and "as available" basis. Developer is solely responsible for any product warranties, whether express or implied by law, to the extent not effectively disclaimed. In the event of any failure of Booknex to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price for the application to you (if any; Booknex is distributed free of charge). To the maximum extent permitted by applicable law, Apple will have no other warranty obligation whatsoever with respect to Booknex, and any other claims, losses, liabilities, damages, costs, or expenses attributable to any failure to conform to any warranty will be Developer’s sole responsibility.'
					},
					{
						label: '5. Product Claims',
						detail:
							'Developer, not Apple, is responsible for addressing any claims by you or any third party relating to Booknex or your possession and/or use of Booknex, including but not limited to: (i) product liability claims; (ii) any claim that Booknex fails to conform to any applicable legal or regulatory requirement; and (iii) claims arising under consumer protection, privacy, or similar legislation.'
					},
					{
						label: '6. Intellectual Property Claims',
						detail:
							'In the event of any third-party claim that Booknex or your possession and use of Booknex infringes that third party’s intellectual property rights, Developer, not Apple, will be solely responsible for the investigation, defense, settlement, and discharge of any such intellectual property infringement claim.'
					},
					{
						label: '7. Legal Compliance',
						detail:
							'You represent and warrant that (i) you are not located in a country that is subject to a U.S. Government embargo, or that has been designated by the U.S. Government as a "terrorist supporting" country; and (ii) you are not listed on any U.S. Government list of prohibited or restricted parties.'
					},
					{
						label: '8. Developer Name and Contact',
						detail: `Questions, complaints, support requests, or claims regarding Booknex should be directed to Anton Kravchenko (Booknex) at ${CONTACT_EMAIL}.`
					},
					{
						label: '9. Third-Party Terms and Third-Party Beneficiary',
						detail:
							'You must comply with applicable third-party terms of agreement when using Booknex (including your wireless data service terms, Apple Media Services Terms, Google Terms, and Standard Ebooks CC0 attributions). You and Developer acknowledge and agree that Apple and Apple’s subsidiaries are third-party beneficiaries of these Terms, and upon your acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary thereof.'
					}
				]
			}
		]
	},
	{
		id: 'disclaimers-liability',
		title: 'Disclaimers and Limitation of Liability',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} and all third-party integrations (including open-source catalog feeds, on-demand translation, analytics, and cloud storage) are provided "as is" and "as available" without warranties of merchantability, fitness for a particular purpose, non-infringement outside the U.S. public domain, or uninterrupted availability.`
			},
			{
				type: 'paragraph',
				text: 'To the fullest extent permitted by applicable law, Anton Kravchenko / Booknex shall not be liable for indirect, incidental, special, consequential, or punitive damages, or loss of data or personal uploaded files arising out of or relating to your use of Booknex. Nothing in these Terms excludes liability that cannot legally be excluded under applicable mandatory consumer law.'
			}
		]
	},
	{
		id: 'termination-changes',
		title: 'Termination, Updates, and Contact',
		blocks: [
			{
				type: 'paragraph',
				text: `You may stop using ${appName} at any time, opt out of product analytics via Settings → Analytics & Tracking, or permanently delete your account and uploaded data directly inside the app via Settings → Delete account (or by writing to ${CONTACT_EMAIL}). We may suspend or terminate accounts that materially violate these Terms, abuse service infrastructure, or fail to resolve valid intellectual property complaints.`
			},
			{
				type: 'paragraph',
				text: 'We may update these Terms periodically and publish the revised version at https://booknext.anton-kravchenko.com/terms-of-service with a new Effective Date. Continued use of Booknex after revised Terms take effect constitutes acceptance of the updated Terms.'
			},
			{
				type: 'paragraph',
				lead: 'Developer & Support Contact:',
				text: `Anton Kravchenko (${appName}) · ${CONTACT_EMAIL}`
			}
		]
	}
]

const Page = () => (
	<LegalDocument
		eyebrow='Terms of Service'
		title='App usage rules and Apple Store terms'
		summary='How Booknex works, open-source Standard Ebooks EPUB licensing, personal document uploads, and canonical Apple App Store End-User License Agreement terms.'
		effectiveDate={EFFECTIVE_DATE}
		lastUpdated={EFFECTIVE_DATE}
		highlights={[
			{ label: 'Public Catalog', value: 'Standard Ebooks · CC0 1.0' },
			{ label: 'Personal Files', value: 'Private .epub up to 50 MB' },
			{ label: 'Focus Reader', value: 'Goals, Streaks & Sync' }
		]}
		crossLink={{
			prompt: 'Need details on PostHog analytics, Sentry diagnostics, or OAuth data?',
			label: 'Read the Privacy Policy',
			href: '/privacy-policy'
		}}
		sections={sections}
		contactEmail={CONTACT_EMAIL}
		mailtoHref={mailLink}
	/>
)

export default Page
