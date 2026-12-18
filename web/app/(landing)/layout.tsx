import type { ReactNode } from 'react'
import { Footer } from '@/app/(landing)/footer'
import { Header } from '@/app/(landing)/header'

const Layout = ({ children }: { children: ReactNode }) => (
	<div>
		<Header />
		<main
			style={{
				minHeight: 'calc(100vh - 9rem - 3rem)'
			}}>
			{children}
		</main>
		<Footer />
	</div>
)

export default Layout
