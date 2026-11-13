import {
	calculateProgress,
	scrollCalculateProgress
} from '@/screens/reader/scripts/calculate-progress'
import { finishBookButton } from '@/screens/reader/scripts/html-elements/finish-book'
import { selectMenuHtml } from '@/screens/reader/scripts/html-elements/select-menu'
import { markSelectScript } from '@/screens/reader/scripts/mark-select'
import {
	onSelectTextScript,
	selectMenuActions,
	textSelectMenu
} from '@/screens/reader/scripts/text-selection-scripts'
import { utilsScripts } from '@/screens/reader/scripts/utils-scripts'
import type { ReactionByBookOutput } from '@/shared/api-client'

interface ComposeReaderViewHtmlProperties {
	title: string
	picture: string
	file: string
	fontFacesCss: string
	defaultProperties: {
		scrollPosition: number
		theme: string
		reactions: ReactionByBookOutput[]
	}
}

export const composeReaderViewHtml = ({
	title,
	file,
	fontFacesCss,
	defaultProperties
}: ComposeReaderViewHtmlProperties) => `
				<head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
				<title>${title}</title>
				<style id="reader-font-faces">${fontFacesCss}</style>
			</head>

			<div id="reader-content">
			${file}
			</div>
			<style id="reader-theme-style">${defaultProperties.theme}</style>
			${finishBookButton}
			${selectMenuHtml}

			<script>
						${utilsScripts}
						${markSelectScript}

						function postFinishLoading() {
							try {
								window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'finish-loading' }));
							} catch (error) {}
						}

						function bootReaderUi() {
							try {
								window.scrollTo({
									top: ${defaultProperties.scrollPosition}
								});
								${calculateProgress}
								${onSelectTextScript}
								${textSelectMenu}
								${selectMenuActions}
								${scrollCalculateProgress}
							} catch (error) {
								try {
									window.ReactNativeWebView.postMessage(JSON.stringify({
										type: 'error',
										payload: String(error && error.message ? error.message : error)
									}));
								} catch (postError) {}
							} finally {
								postFinishLoading();
							}
						}

						function loadMarkJs(onReady) {
							if (window.Mark) {
								onReady();
								return;
							}
							var script = document.createElement('script');
							script.src = 'https://cdn.jsdelivr.net/npm/mark.js@8.11.1/dist/mark.min.js';
							script.async = true;
							script.onload = onReady;
							script.onerror = onReady;
							document.head.appendChild(script);
						}

						function applyReactionsWhenReady() {
							if (typeof wrapReactionsInMarkTag === 'function' && window.Mark) {
								wrapReactionsInMarkTag(${JSON.stringify(defaultProperties.reactions)});
							}
						}

						function onDomReady() {
							bootReaderUi();
							loadMarkJs(applyReactionsWhenReady);
						}

						if (document.readyState === 'loading') {
							document.addEventListener('DOMContentLoaded', onDomReady);
						} else {
							onDomReady();
						}
</script>
`
