import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import {
	getCachedReaderFontFacesCss,
	loadReaderFontFacesCss
} from '@/screens/reader/injections/font-injection'
import { composeReaderViewHtml } from '@/screens/reader/injections/compose-html-injection'
import { withInjectReturn } from '@/screens/reader/functions/inject-javascript'
import { chromeToggleScript } from '@/screens/reader/scripts/chrome-toggle'
import type { ReactionByBookOutput } from '@/shared/api-client'
import type { FunctionType } from '@/shared/types'
import { reportError } from '@/utils/error-tracking'
import { errorToast } from '@/utils/toast'
import { forwardRef, useEffect, useMemo, useState } from 'react'
import { View } from 'react-native'
import WebView, { type WebViewMessageEvent } from 'react-native-webview'

export interface ReaderViewerProperties {
	slug: string
	readerUiVisible: boolean
	file: string
	picture: string
	title: string
	defaultProperties: {
		scrollPosition: number
		theme: string
		reactions: ReactionByBookOutput[]
	}
	colorScheme: ThemePackType
	onMessage: (event: WebViewMessageEvent) => Promise<void>
	onLoadEnd?: FunctionType
	onLinkPress?: (payload: { href: string; text?: string }) => void
}

const ReaderViewer = forwardRef(
	(properties: ReaderViewerProperties, reference: any) => {
		const {
			slug,
			defaultProperties,
			colorScheme,
			title,
			onMessage,
			onLoadEnd,
			onLinkPress,
			picture,
			file
		} = properties
		const [fontFacesCss, setFontFacesCss] = useState<string | null>(() =>
			getCachedReaderFontFacesCss()
		)

		useEffect(() => {
			if (fontFacesCss !== null) return
			let active = true
			loadReaderFontFacesCss()
				.then(css => {
					if (active) setFontFacesCss(css)
				})
				.catch(error => {
					reportError(error, {
						scope: 'reader:fonts',
						action: 'Load reader custom fonts',
						level: 'warning'
					})
					if (active) setFontFacesCss('')
				})
			return () => {
				active = false
			}
		}, [fontFacesCss])

		const html = useMemo(() => {
			if (!defaultProperties || fontFacesCss === null) return ''
			return composeReaderViewHtml({
				defaultProperties,
				file,
				picture,
				title,
				fontFacesCss
			})
		}, [defaultProperties, file, fontFacesCss, picture, title])

		const source = useMemo(() => ({ baseUrl: '', html }), [html])

		if (!defaultProperties || fontFacesCss === null)
			return (
				<View
					style={{
						flex: 1,
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
				/>
			)

		return (
			<View
				style={{
					flex: 1,
					width: '100%',
					backgroundColor: colorScheme.colorPalette.background.normal
				}}>
				<WebView
					key={slug}
					scrollEnabled
					nestedScrollEnabled
					javaScriptEnabled
					mixedContentMode='compatibility'
					allowFileAccess
					allowFileAccessFromFileURLs
					allowUniversalAccessFromFileURLs
					overScrollMode='never'
					ref={reference}
					originWhitelist={['*']}
					injectedJavaScriptBeforeContentLoaded={withInjectReturn(
						chromeToggleScript
					)}
					injectedJavaScript={withInjectReturn(chromeToggleScript)}
					showsVerticalScrollIndicator={false}
					menuItems={[]}
					decelerationRate='normal'
					renderLoading={() => (
						<View
							style={{
								flex: 1,
								backgroundColor: colorScheme.colorPalette.background.normal
							}}
						/>
					)}
					source={source}
					containerStyle={{
						flex: 1,
						width: '100%',
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
					style={{
						flex: 1,
						width: '100%',
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
					onShouldStartLoadWithRequest={request => {
						const url = request.url || ''
						if (url === 'about:blank' || url.startsWith('data:')) {
							return true
						}
						if (request.isTopFrame !== false) {
							onLinkPress?.({ href: url })
						}
						return false
					}}
					onError={syntheticEvent => {
						const { nativeEvent } = syntheticEvent
						errorToast(
							new Error(
								nativeEvent.description || 'Failed to load book viewer'
							),
							{
								scope: 'reader:webview-error',
								action: 'Render book WebView',
								code:
									nativeEvent.code !== undefined
										? String(nativeEvent.code)
										: undefined,
								extra: {
									title,
									url: nativeEvent.url
								}
							}
						)
					}}
					onHttpError={syntheticEvent => {
						const { nativeEvent } = syntheticEvent
						reportError(
							new Error(
								`WebView HTTP ${nativeEvent.statusCode}: ${nativeEvent.description || 'Resource load failed'}`
							),
							{
								scope: 'reader:webview-http',
								action: 'Load WebView resource',
								level: 'warning',
								code: `HTTP_${nativeEvent.statusCode}`,
								extra: {
									title,
									url: nativeEvent.url
								}
							}
						)
					}}
					onRenderProcessGone={syntheticEvent => {
						const { nativeEvent } = syntheticEvent
						reportError(
							new Error('Reader WebView process terminated unexpectedly'),
							{
								scope: 'reader:webview-crash',
								action: 'WebView render process',
								level: 'fatal',
								extra: {
									title,
									didCrash: nativeEvent.didCrash
								}
							}
						)
					}}
					onMessage={onMessage}
					onLoadEnd={() => onLoadEnd?.()}
				/>
			</View>
		)
	}
)
export default ReaderViewer
