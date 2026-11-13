import { withSentryConfig } from '@sentry/nextjs/config'
import type { NextConfig } from 'next'

const storagePatterns = (() => {
	const patterns: NonNullable<NextConfig['images']>['remotePatterns'] = [
		{
			protocol: 'https',
			hostname: 'f005.backblazeb2.com',
			pathname: '/**'
		},
		{
			protocol: 'http',
			hostname: 'localhost',
			pathname: '/**'
		},
		{
			protocol: 'https',
			hostname: 'localhost',
			pathname: '/**'
		}
	]
	const storageUrl = process.env.STORAGE_URL
	if (storageUrl) {
		try {
			const parsed = new URL(storageUrl)
			patterns.push({
				protocol: parsed.protocol.replace(':', '') as 'http' | 'https',
				hostname: parsed.hostname,
				pathname: '/**'
			})
		} catch {
			// ignore invalid STORAGE_URL at build time
		}
	}
	return patterns
})()

const nextConfig: NextConfig = {
	reactStrictMode: true,
	images: {
		remotePatterns: storagePatterns
	},
	env: {
		CLIENT_ID: process.env.CLIENT_ID,
		SERVER_URL: process.env.SERVER_URL,
		STORAGE_URL: process.env.STORAGE_URL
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
