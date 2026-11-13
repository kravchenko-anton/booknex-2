import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import { loadReaderFontFacesCss } from '@/screens/reader/injections/font-injection'
import { composeReaderViewHtml } from '@/screens/reader/injections/compose-html-injection'
import { withInjectReturn } from '@/screens/reader/functions/inject-javascript'
import { chromeToggleScript } from '@/screens/reader/scripts/chrome-toggle'
import { windowWidth } from '@/utils/dimensions'
import type { ReactionByBookOutput } from '@/shared/api-client'
import type { FunctionType } from '@/shared/types'
import { forwardRef, useEffect, useState } from 'react'
import { View } from 'react-native'
import WebView, { type WebViewMessageEvent } from 'react-native-webview'

export interface ReaderViewerProperties {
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
}

const ReaderViewer = forwardRef(
	(properties: ReaderViewerProperties, reference: any) => {
		const {
			defaultProperties,
			colorScheme,
			title,
			onMessage,
			onLoadEnd,
			picture,
			file
		} = properties
		const [fontFacesCss, setFontFacesCss] = useState<string | null>(null)

		useEffect(() => {
			let active = true
			loadReaderFontFacesCss()
				.then(css => {
					if (active) setFontFacesCss(css)
				})
				.catch(() => {
					if (active) setFontFacesCss('')
				})
			return () => {
				active = false
			}
		}, [])

		if (!defaultProperties || fontFacesCss === null)
			return (
				<View
					className='flex-1'
					style={{
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
				/>
			)

		return (
			<View className='m-0 h-screen w-screen flex-1 items-center justify-center p-0'>
				<WebView
					scrollEnabled
					javaScriptEnabled
					mixedContentMode='compatibility'
					allowFileAccess
					allowFileAccessFromFileURLs
					allowUniversalAccessFromFileURLs
					ref={reference}
					originWhitelist={['*']}
					injectedJavaScriptBeforeContentLoaded={withInjectReturn(
						chromeToggleScript
					)}
					injectedJavaScript={withInjectReturn(chromeToggleScript)}
					showsVerticalScrollIndicator={false}
					className='bottom-0 left-0 right-0 top-0 z-10 m-0 p-0'
					menuItems={[]}
					decelerationRate='normal'
					renderLoading={() => (
						<View
							className='h-screen w-screen'
							style={{
								backgroundColor: colorScheme.colorPalette.background.normal
							}}
						/>
					)}
					source={{
						baseUrl: '',
						html: composeReaderViewHtml({
							defaultProperties,
							file,
							picture,
							title,
							fontFacesCss
						})
					}}
					style={{
						width: windowWidth,
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
					onMessage={onMessage}
					onLoadEnd={() => onLoadEnd?.()}
				/>
			</View>
		)
	}
)
export default ReaderViewer
