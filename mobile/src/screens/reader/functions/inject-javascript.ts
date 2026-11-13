import type WebView from 'react-native-webview'

export const withInjectReturn = (script: string) => {
	const trimmed = script.trim().replace(/;?\s*$/, '')
	return `${trimmed}; true;`
}

export const injectReaderJavaScript = (
	viewer: WebView | null | undefined,
	script: string
) => {
	viewer?.injectJavaScript(withInjectReturn(script))
}
