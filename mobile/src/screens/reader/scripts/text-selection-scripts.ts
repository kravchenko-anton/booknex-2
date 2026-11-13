export const textSElectionLimit = 1200
export const onSelectTextScript = `
let position = { x: 0, y: 0 };
let timeoutId = null;

document.addEventListener('selectionchange', () => {
	const selection = window.getSelection();
	
	if (timeoutId) {
		clearTimeout(timeoutId);
	}
	
	timeoutId = setTimeout(() => {
		position.x = window.scrollX;
		position.y = window.scrollY;
	}, 100);
	
	if (selection.toString().length > ${textSElectionLimit}) {
		const behavior = selection.toString().length > 2000 ? 'auto' : 'smooth';
		selection.removeAllRanges();
			if (behavior === 'auto') {
				return window.scrollTo(position.x, position.y);
			}
			if (behavior === 'smooth') {
				return window.scrollTo({
					top: position.y,
					left: position.x,
					behavior: 'smooth'
				});
			}
	}
});
`

export const selectMenuActions = `
	const translateButton = document.getElementById('text-menu-translate');
	const shareButton = document.getElementById('text-menu-share');
	const emojiButtons = document.querySelectorAll('.select-menu-reaction-item');
	const hideSelectMenu = () => {
		if (!selectMenu) return;
		selectMenu.style.opacity = '0';
		selectMenu.style.pointerEvents = 'none';
		selectMenu.style.visibility = 'hidden';
		selectMenu.style.display = 'none';
	};
	const getSelectionOffsetRelativeToParent = () => {
		const selection = window.getSelection();
		const range = selection.getRangeAt(0);
		const clonedSelection = range.cloneContents();
		const clonedSelectionText = clonedSelection.textContent;
		const parent = range.commonAncestorContainer.parentNode;
		const text = parent.textContent;
		const startOffset = text.indexOf(clonedSelectionText);
		const endOffset = startOffset + clonedSelectionText.length;
		return { startOffset, endOffset };
	};
	const captureActiveSelection = () => {
		const selection = window.getSelection();
		if (!selection || selection.rangeCount < 1) return null;
		const text = selection.toString();
		if (!text || text.length < 1) return null;
		const range = selection.getRangeAt(0);
		const { startOffset, endOffset } = getSelectionOffsetRelativeToParent();
		return {
			text,
			startOffset,
			endOffset,
			xpath: getXPath(range.commonAncestorContainer.parentNode)
		};
	};

	emojiButtons.forEach((button) => {
		if (!button) return;
		button.addEventListener('click', (event) => {
			event.preventDefault();
			event.stopPropagation();
			const payload = window.__readerActiveSelection;
			if (!payload || !payload.text) return;
			const reaction =
				button.getAttribute('data-reaction') ||
				button.getAttribute('title') ||
				'';
			window.ReactNativeWebView.postMessage(JSON.stringify({
				type: 'reaction',
				payload: {
					text: payload.text,
					reaction,
					range: {
						startOffset: payload.startOffset,
						endOffset: payload.endOffset,
						xpath: payload.xpath
					}
				}
			}));
			window.__readerActiveSelection = null;
			window.getSelection()?.removeAllRanges();
			hideSelectMenu();
		});
	});
	
	if (translateButton) translateButton.addEventListener('click', (event) => {
		event.preventDefault();
		event.stopPropagation();
		const payload = window.__readerActiveSelection;
		const text = payload?.text || document.getSelection()?.toString() || '';
		if (!text.trim()) return;
		window.ReactNativeWebView.postMessage(JSON.stringify({
			type: 'translate',
			payload: { text }
		}));
		window.getSelection()?.removeAllRanges();
		hideSelectMenu();
	});
	
	if (shareButton) shareButton.addEventListener('click', (event) => {
		event.preventDefault();
		event.stopPropagation();
		const payload = window.__readerActiveSelection;
		const text = payload?.text || document.getSelection()?.toString() || '';
		if (!text.trim()) return;
		window.ReactNativeWebView.postMessage(JSON.stringify({
			type: 'share',
			payload: { text }
		}));
		window.getSelection()?.removeAllRanges();
		hideSelectMenu();
	});
`

export const textSelectMenu = `
const selectMenu = document.getElementById('select-menu');
window.__readerActiveSelection = null;
if (selectMenu) {
	selectMenu.style.opacity = '0';
	selectMenu.style.display = 'none';
	selectMenu.style.pointerEvents = 'none';
	selectMenu.style.visibility = 'hidden';
}


let isFirstSelection = true;
document.addEventListener('click', (e) => {
	if (!selectMenu) return;
	if (e.target.closest && e.target.closest('#select-menu')) return;
	isFirstSelection = true;
	window.__readerActiveSelection = null;
	selectMenu.style.opacity = '0';
	setTimeout(() => {
		selectMenu.style.display = 'none';
		selectMenu.style.pointerEvents = 'none';
		selectMenu.style.visibility = 'hidden';
	}, 100);
});


document.addEventListener('contextmenu', (e) => {
	if (!selectMenu || typeof captureActiveSelection !== 'function') return;
	isFirstSelection = true;	

	const activeSelection = window.getSelection();
	if (!activeSelection || activeSelection.toString().length < 2) return;
	const captured = captureActiveSelection();
	if (!captured) return;
	window.__readerActiveSelection = captured;
	
	window.ReactNativeWebView.postMessage(JSON.stringify({
		type: 'selection',
		payload: {
			text: captured.text,
			range: {
				startOffset: captured.startOffset,
				endOffset: captured.endOffset,
				xpath: captured.xpath
			}
		}
	}));
	const rect = activeSelection.getRangeAt(0).getBoundingClientRect();
	const screenHeight = window.innerHeight;
	const isOverlappingBottom = screenHeight - rect.top < 500;
	const topPosition = (rect.top + window.scrollY - 250) + 'px';
	const bottomPosition = (rect.top + window.scrollY + 60) + 'px';
	selectMenu.style.top = isOverlappingBottom ? topPosition : bottomPosition;

	setTimeout(() => {
		selectMenu.style.opacity = '1';
	}, 50);
	selectMenu.style.pointerEvents = 'auto';
	selectMenu.style.display = 'flex';
	selectMenu.style.flexDirection = 'column';
	selectMenu.style.visibility = 'visible';

	
	const startXpath = getXPath(activeSelection.getRangeAt(0).startContainer.parentNode);
	const endXpath = getXPath(activeSelection.getRangeAt(0).endContainer.parentNode);
	const reactionItems = document.querySelectorAll('.select-menu-reaction-item');
		
	const isOverlappingMark = Boolean(activeSelection.getRangeAt(0).cloneContents().querySelector('mark'));
	const isParentTagMark = Boolean(activeSelection.getRangeAt(0).commonAncestorContainer.parentNode.tagName === 'MARK');
	if (isOverlappingMark || startXpath !== endXpath || isParentTagMark ) { 
		reactionItems.forEach((item) => {
			item.style.opacity = '0.5';
			item.style.pointerEvents = 'none';
		});
	}
	else {
		reactionItems.forEach((item) => {
			item.style.opacity = '1';
			item.style.pointerEvents = 'auto';
		});
	}
});

document.addEventListener('selectionchange', () => {
	if (!selectMenu) return;
	if (!isFirstSelection) { 
		setTimeout(() => {
			selectMenu.style.opacity = '0';
		}, 50);
		selectMenu.style.pointerEvents = 'none';
		selectMenu.style.visibility = 'hidden';
		selectMenu.style.display = 'none';
	}
	isFirstSelection = false;
});
`
