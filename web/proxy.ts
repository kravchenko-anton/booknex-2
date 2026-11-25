import { appStoreUrl } from '@/shared/app-store'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const agentUserAgent =
	/bot|crawl|spider|slurp|applebot|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|googlebot|google-inspection|adsbot|mediapartners|bingbot|yandex|baidu|duckduck|semrush|ahrefs|mj12|petalbot|bytespider|amazonbot|ccbot|diffbot|meta-external|facebookbot|linkedinbot|ia_archiver|wget|curl|python|httpx|go-http-client|axios|node-fetch|undici|scrapy|headless/i

const browserUserAgent =
	/Mozilla\/|Chrome\/|Safari\/|Firefox\/|Edg\/|CriOS\/|FxiOS\/|Mobile\//i

const shouldRedirectPeople = (userAgent: string) => {
	const ua = userAgent.trim()
	if (!ua || agentUserAgent.test(ua)) return false
	return browserUserAgent.test(ua)
}

export function proxy(request: NextRequest) {
	const userAgent = request.headers.get('user-agent') ?? ''
	if (!shouldRedirectPeople(userAgent)) return NextResponse.next()

	const response = NextResponse.redirect(appStoreUrl, 302)
	response.headers.set('Link', `<${appStoreUrl}>; rel="alternate"`)
	return response
}

export const config = {
	matcher: '/appstore'
}
