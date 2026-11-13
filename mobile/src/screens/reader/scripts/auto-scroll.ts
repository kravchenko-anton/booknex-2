export const autoScrollScript = `
	(function () {
		if (window.__readerAutoScrollInitialized) return;
		window.__readerAutoScrollInitialized = true;

		var state = {
			enabled: false,
			pxPerSec: 16,
			rafId: null,
			lastTs: 0,
			virtualTop: 0,
			userDragging: false,
			touchStartY: 0,
			dragExceeded: false,
			resumeTimerId: null,
			endSent: false
		};

		window.__readerAutoScrollState = state;

		function readScrollTop() {
			if (typeof getReaderScrollTop === 'function') {
				return getReaderScrollTop();
			}
			return Math.max(
				0,
				window.scrollY ||
					window.pageYOffset ||
					(document.scrollingElement && document.scrollingElement.scrollTop) ||
					document.documentElement.scrollTop ||
					0
			);
		}

		function readMaxTop() {
			var height =
				typeof getReaderScrollHeight === 'function'
					? getReaderScrollHeight()
					: Math.max(
							(document.scrollingElement && document.scrollingElement.scrollHeight) || 0,
							document.documentElement.scrollHeight || 0,
							(document.body && document.body.scrollHeight) || 0
					  );
			return Math.max(0, height - (window.innerHeight || document.documentElement.clientHeight || 0));
		}

		function hasActiveTextSelection() {
			var menu = document.getElementById('select-menu');
			if (menu && menu.style && menu.style.display && menu.style.display !== 'none') {
				return true;
			}
			var sel = window.getSelection ? window.getSelection() : null;
			return Boolean(sel && !sel.isCollapsed && String(sel.toString() || '').trim().length > 0);
		}

		function applyVirtualScroll(top) {
			window.scrollTo(0, top);
			if (document.scrollingElement && Math.abs(document.scrollingElement.scrollTop - top) > 1.5) {
				document.scrollingElement.scrollTop = top;
			}
		}

		function notifyReachedEnd() {
			if (state.endSent) return;
			state.endSent = true;
			if (
				window.ReactNativeWebView &&
				typeof window.ReactNativeWebView.postMessage === 'function'
			) {
				window.ReactNativeWebView.postMessage(
					JSON.stringify({
						type: 'focus-reached-end',
						payload: { scrollTop: readScrollTop() }
					})
				);
			}
		}

		function stopLoop() {
			if (state.rafId != null) {
				cancelAnimationFrame(state.rafId);
				state.rafId = null;
			}
			state.lastTs = 0;
		}

		function tick(now) {
			if (!state.enabled) {
				stopLoop();
				return;
			}

			if (state.userDragging || hasActiveTextSelection()) {
				state.lastTs = 0;
				state.rafId = requestAnimationFrame(tick);
				return;
			}

			if (!state.lastTs) {
				state.lastTs = now;
				state.virtualTop = readScrollTop();
				state.rafId = requestAnimationFrame(tick);
				return;
			}

			var dtSec = Math.min(0.1, Math.max(0, (now - state.lastTs) / 1000));
			state.lastTs = now;

			var maxTop = readMaxTop();
			var nextTop = state.virtualTop + state.pxPerSec * dtSec;

			if (maxTop <= 0 || nextTop >= maxTop - 0.5) {
				state.virtualTop = maxTop;
				applyVirtualScroll(maxTop);
				state.enabled = false;
				stopLoop();
				notifyReachedEnd();
				return;
			}

			state.virtualTop = nextTop;
			applyVirtualScroll(nextTop);
			state.rafId = requestAnimationFrame(tick);
		}

		function startLoop() {
			if (state.rafId != null) return;
			state.lastTs = 0;
			state.rafId = requestAnimationFrame(tick);
		}

		window.__syncAutoScrollTop = function (top) {
			var safeTop = Math.max(0, Number(top) || 0);
			state.virtualTop = safeTop;
			state.lastTs = 0;
			if (safeTop < readMaxTop() - 2) {
				state.endSent = false;
			}
		};

		window.updateFocusScrollSpeed = function (pxPerSec) {
			var parsed = Number(pxPerSec);
			if (isFinite(parsed) && parsed > 0) {
				state.pxPerSec = parsed;
			}
		};

		window.setFocusAutoScroll = function (enabled, pxPerSec) {
			if (typeof pxPerSec !== 'undefined') {
				window.updateFocusScrollSpeed(pxPerSec);
			}
			if (state.resumeTimerId) {
				clearTimeout(state.resumeTimerId);
				state.resumeTimerId = null;
			}
			if (!enabled) {
				state.enabled = false;
				stopLoop();
				return;
			}
			state.endSent = false;
			state.userDragging = false;
			state.dragExceeded = false;
			state.virtualTop = readScrollTop();
			state.enabled = true;
			startLoop();
		};

		document.addEventListener(
			'touchstart',
			function (e) {
				if (!e.touches || e.touches.length === 0) return;
				state.touchStartY = e.touches[0].clientY;
				state.dragExceeded = false;
				if (state.resumeTimerId) {
					clearTimeout(state.resumeTimerId);
					state.resumeTimerId = null;
				}
			},
			{ passive: true }
		);

		document.addEventListener(
			'touchmove',
			function (e) {
				if (!state.enabled || !e.touches || e.touches.length === 0) return;
				var deltaY = Math.abs(e.touches[0].clientY - state.touchStartY);
				if (deltaY > 8) {
					state.dragExceeded = true;
					state.userDragging = true;
				}
			},
			{ passive: true }
		);

		function onTouchEndOrCancel() {
			if (!state.dragExceeded) return;
			state.dragExceeded = false;
			if (state.resumeTimerId) clearTimeout(state.resumeTimerId);
			state.resumeTimerId = setTimeout(function () {
				state.resumeTimerId = null;
				state.userDragging = false;
				state.virtualTop = readScrollTop();
				state.lastTs = 0;
			}, 200);
		}

		document.addEventListener('touchend', onTouchEndOrCancel, { passive: true });
		document.addEventListener('touchcancel', onTouchEndOrCancel, { passive: true });
	})();
`
