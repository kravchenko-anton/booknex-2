import type { MetadataRoute } from 'next'
import { siteUrl } from '@/shared/utils'

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: '*',
				allow: '/'
			},
			{
				userAgent: [
					'Googlebot',
					'Bingbot',
					'Applebot',
					'GPTBot',
					'OAI-SearchBot',
					'ClaudeBot',
					'PerplexityBot'
				],
				allow: '/'
			}
		],
		sitemap: `${siteUrl}/sitemap.xml`,
		host: siteUrl
	}
}
