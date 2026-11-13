export const calculateProgress = `
	function recalculateReadingProgress(preferredChapterId) {
		var currentScrollPosition = typeof getReaderScrollTop === 'function'
			? getReaderScrollTop()
			: (window.scrollY || window.pageYOffset || 0);
		var totalDocHeight = typeof getReaderScrollHeight === 'function'
			? getReaderScrollHeight()
			: Math.max(
				document.documentElement ? document.documentElement.scrollHeight : 0,
				document.body ? document.body.scrollHeight : 0
			);
		var scrollableHeight = Math.max(0, totalDocHeight - window.innerHeight);
		var progress = scrollableHeight > 0
			? (currentScrollPosition / scrollableHeight) * 100
			: 0;
		if (!Number.isFinite(progress)) progress = 0;
		progress = Math.min(100, Math.max(0, progress));

		var chapters = Array.from(document.querySelectorAll('[data-reader-chapter="1"]'));
		if (chapters.length === 0) {
			chapters = Array.from(document.querySelectorAll('section[data-epub-spine="1"]'));
		}
		if (chapters.length === 0) {
			chapters = Array.from(document.querySelectorAll('section'));
		}
		chapters = chapters.filter(function (chapter) { return Boolean(chapter && chapter.id); });

		var chapterBounds = chapters.map(function (chapter) {
			var top = typeof getElementDocumentTop === 'function'
				? getElementDocumentTop(chapter)
				: (chapter.offsetTop || 0);
			return {
				el: chapter,
				id: chapter.id,
				title: chapter.getAttribute('data-title') || '',
				start: Math.max(0, Math.round(top))
			};
		});
		chapterBounds.sort(function (a, b) { return a.start - b.start; });

		var currentChapterProgress = 0;
		var currentChapterIndex = 0;
		var currentChapterLink = '';
		var currentChapterTitle = '';

		if (chapterBounds.length > 0) {
			var activationY = currentScrollPosition + 48;
			var matchedPreferred = false;
			if (preferredChapterId) {
				var prefIdx = chapterBounds.findIndex(function (item) {
					return item.id === preferredChapterId;
				});
				if (prefIdx !== -1) {
					currentChapterIndex = prefIdx;
					matchedPreferred = true;
				}
			}

			if (!matchedPreferred) {
				for (var i = 0; i < chapterBounds.length; i++) {
					if (activationY >= chapterBounds[i].start) {
						currentChapterIndex = i;
					} else {
						break;
					}
				}
			}

			var activeItem = chapterBounds[currentChapterIndex];
			var nextItem = chapterBounds[currentChapterIndex + 1];
			var chapterStart = activeItem.start;
			var chapterEnd = nextItem ? Math.max(chapterStart + 1, nextItem.start) : Math.max(chapterStart + 1, totalDocHeight);
			var chapterSpan = Math.max(1, chapterEnd - chapterStart);
			currentChapterProgress = Math.min(
				100,
				Math.max(0, ((currentScrollPosition - chapterStart) / chapterSpan) * 100)
			);
			currentChapterLink = activeItem.id;
			currentChapterTitle = activeItem.title;
		}

		if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
			window.ReactNativeWebView.postMessage(JSON.stringify({
				type: 'scroll',
				payload: {
					scrollTop: currentScrollPosition,
					progress: progress,
					chapter: {
						chapterLink: currentChapterLink,
						chapterProgress: currentChapterProgress,
						chapterTitle: currentChapterTitle
					}
				}
			}));
		}
	}
`

export const scrollCalculateProgress = `
	(function () {
		if (window.__readerScrollListenerAttached) return;
		window.__readerScrollListenerAttached = true;
		var timerId = null;
		var lastEmitAt = 0;
		var THROTTLE_MS = 450;

		function emitProgress() {
			lastEmitAt = Date.now();
			if (typeof recalculateReadingProgress === 'function') {
				recalculateReadingProgress();
			}
		}

		function onReaderScroll() {
			window.__readerHasUserScrolled = true;
			var now = Date.now();
			if (now - lastEmitAt >= THROTTLE_MS) {
				if (timerId) {
					clearTimeout(timerId);
					timerId = null;
				}
				emitProgress();
				return;
			}
			if (timerId) clearTimeout(timerId);
			timerId = setTimeout(function () {
				timerId = null;
				emitProgress();
			}, 120);
		}
		window.addEventListener('scroll', onReaderScroll, { passive: true });
		document.addEventListener('scroll', onReaderScroll, { capture: true, passive: true });
	})();
`
