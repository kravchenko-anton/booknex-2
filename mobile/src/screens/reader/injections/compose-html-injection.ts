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
import { autoScrollScript } from '@/screens/reader/scripts/auto-scroll'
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

const escapeHtmlTitle = (value: string) =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')

const sanitizeStyleContent = (css: string) =>
	css.replace(/<\/style/gi, '<\\/style')

export const composeReaderViewHtml = ({
	title,
	file,
	fontFacesCss,
	defaultProperties
}: ComposeReaderViewHtmlProperties) => `<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
	<title>${escapeHtmlTitle(title || 'Reader')}</title>
	<style id="reader-font-faces">${sanitizeStyleContent(fontFacesCss)}</style>
	<style id="reader-theme-style">${sanitizeStyleContent(defaultProperties.theme)}</style>
</head>
<body>
	<div id="reader-content">
	${file}
	</div>
	${finishBookButton}
	${selectMenuHtml}

	<script>
		${utilsScripts}
		${autoScrollScript}
		${calculateProgress}
		${markSelectScript}

		function postFinishLoading() {
			try {
				window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'finish-loading' }));
			} catch (error) {}
		}

		function scheduleFinishLoading() {
			if (typeof requestAnimationFrame === 'function') {
				requestAnimationFrame(function () {
					requestAnimationFrame(postFinishLoading);
				});
			} else {
				postFinishLoading();
			}
		}

		function restoreInitialScroll(initialTop) {
			var top = Number(initialTop) || 0;
			if (top <= 0 || window.__readerHasUserScrolled) return;
			if (typeof setReaderScrollTop === 'function') {
				setReaderScrollTop(top);
			} else {
				window.scrollTo({ top: top });
			}
		}

		function bootReaderUi() {
			try {
				var initialTop = ${Number(defaultProperties.scrollPosition) || 0};
				restoreInitialScroll(initialTop);
				recalculateReadingProgress();
				${onSelectTextScript}
				${textSelectMenu}
				${selectMenuActions}
				${scrollCalculateProgress}
				if (initialTop > 0) {
					window.addEventListener('load', function () {
						if (window.__readerHasUserScrolled) return;
						restoreInitialScroll(initialTop);
						recalculateReadingProgress();
					}, { once: true });
				}
			} catch (error) {
				try {
					window.ReactNativeWebView.postMessage(JSON.stringify({
						type: 'error',
						payload: String(error && error.message ? error.message : error)
					}));
				} catch (postError) {}
			} finally {
				scheduleFinishLoading();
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
</body>
</html>`
