import type { Metadata } from 'next'
import {
	LegalDocument,
	type LegalSection
} from '@/components/legal/legal-document'
import { appName, mailLink } from '@/shared/utils'

const CONTACT_EMAIL = 'antkra3@st.amu.edu.pl'
const EFFECTIVE_DATE = 'November 13, 2026'

export const metadata: Metadata = {
	title: 'Privacy Policy',
	description: `How ${appName} collects, uses, stores, and shares information across Google Sign-In, Sign in with Apple, PostHog, Sentry, reading focus tracking, and personal EPUB uploads.`,
	alternates: {
		canonical: '/privacy-policy'
	}
}

const sections: LegalSection[] = [
	{
		id: 'overview',
		title: 'Scope and Data Controller',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} is a minimalist reading and focus application operated by independent developer Anton Kravchenko ("Booknext", "we", "us"). This Privacy Policy explains what personal data we collect and process when you use the ${appName} mobile application (iOS and Android bundle ID com.booknex.app) and website (https://booknext.anton-kravchenko.com).`
			},
			{
				type: 'paragraph',
				text: `By creating an account or using ${appName}, you acknowledge the collection and processing practices described below. If you do not agree with this Policy, please stop using the service and contact us to remove any stored data.`
			}
		]
	},
	{
		id: 'data-collected',
		title: 'Information We Collect',
		blocks: [
			{
				type: 'list',
				items: [
					{
						title: 'Account and Social Sign-In Data',
						text: 'When you sign in via Sign in with Apple or Google Sign-In, we receive your email address (including Apple Hide My Email relay addresses if selected), display or full name (if provided by your identity provider), and a provider user identifier (socialId), together with your internal role and account timestamps. We do not collect passwords, contacts, photos, location, microphone, or camera access.'
					},
					{
						title: 'Reading Progress and Focus Mode Metrics',
						text: 'To synchronize your library and Focus analytics, we store the books on your Reading, Saved, and Finished shelves, chapter and scroll positions, start and end progress percentages, daily reading goal targets (10 to 180 minutes), Focus Mode auto-scroll speed settings, total time spent reading, active Focus Mode time, streaks, and weekly reading activity.'
					},
					{
						title: 'Highlights, Reactions, and Impressions',
						text: 'When you highlight or react to passages in a book, we store the selected excerpt and attached reaction metadata. When you rate or review a finished book, we store your rating (1 to 5), selected descriptive tags, and any optional comment you write.'
					},
					{
						title: 'Personal EPUB Document Uploads',
						text: 'When you select an .epub file from your device document picker and upload it (up to 50 MB per file), we parse book metadata (such as title, author, chapter structure, and cover artwork) and store your private book assets bound strictly to your user account (isPublic: false). Personal uploads are never shared with other users or published to the public catalog.'
					},
					{
						title: 'On-Demand Translation Excerpts',
						text: 'When you select a passage in the reader and tap Translate, only that selected excerpt and target language are transmitted to our translation service to return the translated text.'
					},
					{
						title: 'Analytics, Crash, and Device Telemetry',
						text: 'We collect app lifecycle events, screen names, custom feature actions, crash stack traces, sanitized HTTP error metadata, and basic device/OS/app version information through PostHog and Sentry as detailed in Section 4.'
					}
				]
			}
		]
	},
	{
		id: 'how-we-use',
		title: 'How We Use Information',
		blocks: [
			{
				type: 'list',
				items: [
					{
						title: 'Authentication and Account Sync',
						text: 'Verify your identity via Apple or Google and maintain your personal library, shelves, reading progress, and Focus statistics across sessions.'
					},
					{
						title: 'Reader and Focus Features',
						text: 'Calculate Focus Mode time versus total reading time, maintain daily reading goals and streaks, render your private uploaded EPUBs, save highlights/reactions, and return on-demand translations.'
					},
					{
						title: 'Reliability, Product Analytics, and Diagnostics',
						text: 'Measure how core reading features are used, detect navigation friction, monitor API health, and investigate crashes or bugs via PostHog and Sentry.'
					},
					{
						title: 'Support and Legal Compliance',
						text: 'Respond to support inquiries, fulfill data access or deletion requests, investigate copyright or abuse notices, and comply with applicable law.'
					}
				]
			}
		]
	},
	{
		id: 'third-parties',
		title: 'Third-Party Libraries and Service Providers',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} relies on specialized third-party SDKs and infrastructure providers to authenticate users, collect product telemetry, diagnose crashes, translate passages, and store files. Only the information necessary for each function is shared:`
			},
			{
				type: 'rows',
				items: [
					{
						label: 'PostHog (posthog-react-native)',
						meta: 'Product Analytics · US Cloud',
						detail:
							'Receives app lifecycle events (install, open, update, background), route-level screen names, explicit user actions, product metrics, sanitized API/action error events (HTTP method, path, status, route parameters, and recent action breadcrumbs), and standard runtime/device context. Signed-in sessions are identified by your email address and role until sign-out (which resets PostHog state). Touch autocapture is disabled, and tokens, passwords, cookies, and JWTs are stripped before sending.',
						href: 'https://us.i.posthog.com'
					},
					{
						label: 'Sentry (@sentry/react-native, @sentry/nextjs, @sentry/node)',
						meta: 'Crash & Performance Diagnostics',
						detail:
							'Receives unhandled exceptions, stack traces, performance traces, device/OS metadata, sanitized API error details, and your signed-in account email and role (cleared on sign-out). On the Booknext web site, Sentry Session Replay operates with all text masked and all media blocked (maskAllText and blockAllMedia enabled). Sensitive keys such as tokens, secrets, passwords, cookies, and JWTs are redacted prior to transmission.',
						href: 'https://sentry.io'
					},
					{
						label: 'Apple Inc. (Sign in with Apple)',
						meta: 'iOS Authentication',
						detail:
							'Verifies your Apple identity token when you choose Sign in with Apple and provides your chosen email (or Apple relay email) and optional name to create or access your Booknext account.',
						href: 'https://www.apple.com/legal/privacy/'
					},
					{
						label: 'Google LLC (Google Sign-In)',
						meta: 'OAuth Authentication',
						detail:
							'Verifies your Google identity token when you choose Google Sign-In and shares your basic account email and display name with Booknext solely for sign-in.',
						href: 'https://policies.google.com/privacy'
					},
					{
						label: 'LibreTranslate Service',
						meta: 'On-Demand Translation',
						detail:
							'Processes only the specific text passage you highlight and explicitly send for translation inside the reader, along with language parameters.'
					},
					{
						label: 'Railway, Backblaze B2, and Expo Updates',
						meta: 'Hosting, Storage & OTA Updates',
						detail:
							'Host the Booknext backend API and PostgreSQL database (Railway), store book covers, formatted public EPUB chapters, and private user-uploaded EPUB resources (Backblaze B2 / S3-compatible storage), and deliver over-the-air JavaScript and asset updates (Expo EAS Updates).'
					}
				]
			}
		]
	},
	{
		id: 'tracking-ads',
		title: 'No Advertising, Data Sales, or Cross-App Tracking',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} contains no third-party advertising networks and displays no targeted ads. We do not sell, rent, or trade your personal data to data brokers, marketers, or advertisers.`
			},
			{
				type: 'paragraph',
				text: `We do not use the iOS Advertising Identifier (IDFA) and do not link PostHog or Sentry data with third-party data to track you across other companies' apps or websites. Telemetry is collected strictly as first-party product analytics and stability diagnostics.`
			},
			{
				type: 'note',
				title: 'App Tracking Transparency (ATT) Boundary',
				text: 'Because Booknext does not engage in cross-app or cross-site tracking as defined by Apple App Store Review Guidelines, it does not present an ATT ad-tracking prompt. If tracking functionality is ever introduced in a future version, we will update this Policy and ask for explicit system permission beforehand.'
			}
		]
	},
	{
		id: 'local-storage',
		title: 'On-Device Storage and Offline Cache',
		blocks: [
			{
				type: 'list',
				items: [
					{
						title: 'Secure Token Storage (expo-secure-store)',
						text: 'Access and refresh authentication JWT tokens are stored in OS-protected encrypted storage on your device.'
					},
					{
						title: 'Local Preferences and Query Cache (MMKV)',
						text: 'Your reader appearance choices (theme, font family, font size, line height, horizontal margins, Focus speed, haptic feedback preference) and cached API responses are stored locally for instant startup.'
					},
					{
						title: 'Device File Cache (expo-file-system)',
						text: 'Opened catalog books and personal uploaded EPUB content are cached on your device so reading remains responsive even when offline.'
					}
				]
			}
		]
	},
	{
		id: 'security',
		title: 'Data Security and Redaction',
		blocks: [
			{
				type: 'paragraph',
				text: 'All network communication between the Booknext app, web application, and backend services uses encrypted HTTPS/TLS connections. Private uploaded EPUB books are scoped to your owner identifier and rejected for unauthorized access.'
			},
			{
				type: 'paragraph',
				text: 'Before diagnostic or analytics payloads leave your device, Booknext sanitizes known credential patterns and sensitive fields (including authorization headers, bearer JWT tokens, passwords, secrets, cookies, API keys, and social ID tokens). While we implement reasonable technical safeguards, no internet transmission or storage system can be guaranteed 100% secure.'
			}
		]
	},
	{
		id: 'retention-deletion',
		title: 'Data Retention and Account Deletion',
		blocks: [
			{
				type: 'paragraph',
				text: 'We retain your account profile, reading history, Focus statistics, highlights/reactions, book impressions, and private uploaded EPUBs while your account remains active or as necessary to operate Booknext.'
			},
			{
				type: 'list',
				items: [
					{
						title: 'Analytics & Tracking Opt-Out (Stop Tracking)',
						text: 'You can disable all product analytics and user-linked diagnostics at any time via Settings → Analytics & Tracking inside the mobile app (or by sending standard HTTP privacy signals such as X-Tracking-Enabled: false, DNT: 1, or Sec-GPC: 1). Turning off Analytics & Tracking immediately opts out PostHog on your device, clears your active PostHog and Sentry user identity, and stops the Booknext backend from recording PostHog events, person properties, or Sentry diagnostics for your account.'
					},
					{
						title: 'Signing Out and Uninstalling',
						text: 'Signing out clears local authentication tokens from secure device storage and resets your active user identity in PostHog and Sentry. Uninstalling the app deletes local MMKV preferences and cached EPUB files.'
					},
					{
						title: 'Permanent Account Deletion (In-App & Email)',
						text: `You can permanently delete your Booknext account at any time directly inside the app via Settings → Delete account (in compliance with Apple App Store Review Guideline 5.1.1(v)) or by emailing ${CONTACT_EMAIL}. In-app account deletion immediately revokes your Sign in with Apple token via Apple's REST API (where applicable) and permanently deletes your profile, reading history, Focus logs, highlights, impressions, and private uploaded EPUB files from our database and storage.`
					}
				]
			}
		]
	},
	{
		id: 'international-rights',
		title: 'International Transfers and Your Privacy Rights',
		blocks: [
			{
				type: 'paragraph',
				text: 'Your information may be processed on servers located in the United States and other countries where our infrastructure, analytics (including PostHog US Cloud), error monitoring, and authentication providers operate. Those jurisdictions may have data protection laws that differ from your country of residence.'
			},
			{
				type: 'paragraph',
				text: `Subject to applicable law (such as EEA/UK GDPR or California CCPA/CPRA), you have the right to request access to your personal data, correction of inaccurate data, export of portable reading records, restriction or objection to certain processing (including toggling off Analytics & Tracking in Settings), and deletion of your account. To exercise any right without discrimination, use the in-app privacy controls or contact us at ${CONTACT_EMAIL}.`
			}
		]
	},
	{
		id: 'children',
		title: 'Children and Minimum Age',
		blocks: [
			{
				type: 'paragraph',
				text: `${appName} is not intended for children under 13 years of age (or the higher minimum digital consent age required in your country, such as 16 where applicable without parental authorization). We do not knowingly collect personal information from children below the applicable age threshold. If you believe a child has provided personal data to Booknext, please email ${CONTACT_EMAIL} so we can delete the account and records.`
			}
		]
	},
	{
		id: 'changes-contact',
		title: 'Changes to This Policy and Contact',
		blocks: [
			{
				type: 'paragraph',
				text: 'We may update this Privacy Policy as we add new app capabilities, update third-party SDKs, or respond to legal and App Store requirements. When we make updates, we revise the Effective and Updated dates above and publish the updated document at https://booknext.anton-kravchenko.com/privacy-policy.'
			},
			{
				type: 'paragraph',
				lead: 'Privacy Contact:',
				text: `Anton Kravchenko (${appName}) · ${CONTACT_EMAIL}`
			}
		]
	}
]

const Page = () => (
	<LegalDocument
		eyebrow='Privacy Policy'
		title='How Booknext handles your data'
		summary='Clear disclosure of account authentication, Focus Mode reading metrics, private EPUB uploads, and third-party libraries including PostHog and Sentry.'
		effectiveDate={EFFECTIVE_DATE}
		lastUpdated={EFFECTIVE_DATE}
		highlights={[
			{ label: 'Sign-In', value: 'Apple & Google OAuth' },
			{ label: 'Analytics & Crashes', value: 'PostHog & Sentry' },
			{ label: 'Ad Tracking / Sales', value: 'None · Zero Ads' }
		]}
		crossLink={{
			prompt: 'Looking for usage rules, Standard Ebooks licensing, or Apple EULA terms?',
			label: 'Read the Terms of Service',
			href: '/terms-of-service'
		}}
		sections={sections}
		contactEmail={CONTACT_EMAIL}
		mailtoHref={mailLink}
	/>
)

export default Page
