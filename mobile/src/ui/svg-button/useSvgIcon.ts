import { reportError } from '@/utils/error-tracking'
import { storage } from '@/utils/storage'
import { getFileUrl } from '@/shared/api-config'
import { useLayoutEffect, useState } from 'react'

export const storedSvgPath = 'svg-icon'

export const useSvgIcon = (svgUri: string, emoji: string) => {
	const [svgContent, setSvgContent] = useState<{
		type: 'emoji' | 'svg'
		content: string
	} | null>(null)
	useLayoutEffect(() => {
		const getSvgFromStorage = async () => {
			if (!svgUri?.trim() || !svgUri.includes('.')) {
				setSvgContent({
					type: 'emoji',
					content: emoji
				})
				return
			}
			const svg = storage.getString(storedSvgPath + svgUri)
			if (svg) {
				setSvgContent({
					type: 'svg',
					content: svg
				})
			}
			if (!svg) {
				const fetchedSvg = await fetch(getFileUrl(svgUri))
					.then(response => {
						if (response.status === 200) return response.text()
						throw new Error('Failed to fetch svg')
					})
					.catch(error => {
						reportError(error, {
							scope: 'ui:svg-icon',
							action: 'Fetch genre SVG icon',
							level: 'warning',
							extra: { svgUri }
						})
						setSvgContent({
							type: 'emoji',
							content: emoji
						})
					})
				if (!fetchedSvg) return
				storage.set(storedSvgPath + svgUri, fetchedSvg)
				setSvgContent({
					type: 'svg',
					content: fetchedSvg
				})
			}
		}
		getSvgFromStorage()
	}, [svgUri])

	return svgContent
}
