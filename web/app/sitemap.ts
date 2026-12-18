import type { MetadataRoute } from 'next'
import { siteUrl } from '@/shared/utils'

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date()
	return [
		{
			url: siteUrl,
			lastModified: now,
			changeFrequency: 'weekly',
			priority: 1
		},
		{
			url: `${siteUrl}/about-us`,
			lastModified: now,
			changeFrequency: 'monthly',
			priority: 0.9
		},
		{
			url: `${siteUrl}/appstore`,
			lastModified: now,
			changeFrequency: 'monthly',
			priority: 0.8
		},
		{
			url: `${siteUrl}/llms.txt`,
			lastModified: now,
			changeFrequency: 'monthly',
			priority: 0.7
		},
		{
			url: `${siteUrl}/privacy-policy`,
			lastModified: now,
			changeFrequency: 'yearly',
			priority: 0.4
		},
		{
			url: `${siteUrl}/terms-of-service`,
			lastModified: now,
			changeFrequency: 'yearly',
			priority: 0.4
		}
	]
}
