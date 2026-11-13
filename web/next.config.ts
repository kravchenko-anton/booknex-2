import { withSentryConfig } from '@sentry/nextjs/config'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactStrictMode: true,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'f005.backblazeb2.com',
				pathname: '/**'
			},
			{
				protocol: 'https',
				hostname: 'localhost',
				pathname: '/**'
			}
		]
	},
	env: {
		CLIENT_ID: process.env.CLIENT_ID,
		SERVER_URL: process.env.SERVER_URL
	},
	turbopack: {
		rules: {
			'*.svg': {
				loaders: ['@svgr/webpack'],
				as: '*.js'
			}
		}
	},
	webpack(config) {
		config.module.rules.push({
			test: /\.svg$/i,
			issuer: /\.[jt]sx?$/,
			use: ['@svgr/webpack']
		})
		return config
	}
}

export default withSentryConfig(nextConfig, {
	org: 'booknex',
	project: 'web',
	silent: true,
	sourcemaps: {
		disable: true
	}
})
