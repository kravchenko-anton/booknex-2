export const chromeToggleScript = `
(function () {
	if (window.__readerChromeToggleInstalled) return;
	window.__readerChromeToggleInstalled = true;

	var TAP_MOVE_PX = 14;
	var TAP_MAX_MS = 280;
	var startX = 0;
	var startY = 0;
	var startAt = 0;
	var moved = false;
	var tracking = false;
	var lastToggleAt = 0;

	function isInteractiveTarget(target) {
		var el = target && target.nodeType === 3 ? target.parentElement : target;
		if (!el || !el.closest) return false;
		return Boolean(
			el.closest('a, button, input, textarea, select, mark, #select-menu, .finish-book-button, .finish-book-button-container')
		);
	}

	function hasTextSelection() {
		var selection = window.getSelection && window.getSelection();
		return Boolean(selection && selection.toString && selection.toString().trim().length > 0);
	}

	function isSelectMenuVisible() {
		var selectMenu = document.getElementById('select-menu');
		if (!selectMenu) return false;
		var style = window.getComputedStyle(selectMenu);
		return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
	}

	function toggleChrome() {
		var now = Date.now();
		if (now - lastToggleAt < 320) return;
		lastToggleAt = now;
		if (!window.ReactNativeWebView || !window.ReactNativeWebView.postMessage) return;
		window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'toggle-chrome' }));
	}

	document.addEventListener('touchstart', function (event) {
		if (!event.touches || event.touches.length !== 1) {
			tracking = false;
			return;
		}
		tracking = true;
		moved = false;
		startAt = Date.now();
		startX = event.touches[0].clientX;
		startY = event.touches[0].clientY;
	}, { capture: true, passive: true });

	document.addEventListener('touchmove', function (event) {
		if (!tracking || !event.touches || !event.touches[0]) return;
		var dx = Math.abs(event.touches[0].clientX - startX);
		var dy = Math.abs(event.touches[0].clientY - startY);
		if (dx > TAP_MOVE_PX || dy > TAP_MOVE_PX) moved = true;
	}, { capture: true, passive: true });

	document.addEventListener('touchend', function (event) {
		if (!tracking) return;
		tracking = false;
		if (moved) return;
		if (Date.now() - startAt > TAP_MAX_MS) return;
		var target = event.target;
		if (isInteractiveTarget(target)) return;
		if (hasTextSelection()) return;
		if (isSelectMenuVisible()) return;
		toggleChrome();
	}, { capture: true, passive: true });

	document.addEventListener('click', function (event) {
		if (moved) return;
		if (Date.now() - startAt > TAP_MAX_MS && startAt !== 0) return;
		if (isInteractiveTarget(event.target)) return;
		if (hasTextSelection()) return;
		if (isSelectMenuVisible()) return;
		toggleChrome();
	}, true);
})();
`
