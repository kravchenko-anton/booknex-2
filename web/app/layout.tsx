import '../env-config'

import { appName } from '@/shared/utils'
import { Space_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'
import './global.css'

export const metadata = {
	title: appName,
	description: 'Mobile app for reading books'
}

const font = Space_Grotesk({ subsets: ['latin'] })

const RootLayout = ({ children }: { children: ReactNode }) => (
	<html lang='en'>
		<head>
			<link rel='icon' href='/favicon.svg' type='image/svg+xml' />
			<link rel='icon' href='/favicon.png' type='image/png' sizes='32x32' />
			<meta charSet='utf-8' />
		</head>
		<body style={{ ...font.style }}>{children}</body>
	</html>
)

export default RootLayout
