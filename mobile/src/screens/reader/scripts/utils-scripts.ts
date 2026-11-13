import { calculateProgress } from './calculate-progress'

export const utilsScripts = `
function getCharactersCountUntilNode(node, parent) {
  var walker = document.createTreeWalker(
    parent || document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );
  var found = false;
  var chars = 0;
  while (walker.nextNode()) {
    if(walker.currentNode === node) {
      found = true;
      break;
    }
    chars += walker.currentNode.textContent.length;
  }
  if(found) {
    return chars;
  }
  else return -1;
}


		const slugify = (textContent) => textContent.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
	function scrollToChapter(link) {
	document.getElementById(link)?.scrollIntoView({ behavior: 'auto' })
	${calculateProgress}
}

function removeAllTextSelection() {
	window.getSelection().removeAllRanges();
}


	function scrollToProgress(progress) {
		const ratio = Number(progress);
		const safeRatio = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
		const scrollHeight = Math.max(
			document.documentElement.scrollHeight,
			document.body.scrollHeight
		);
		const scrollTop = Math.max(0, (scrollHeight - window.innerHeight) * safeRatio);
		window.scrollTo({
			top: scrollTop
		});
		${calculateProgress}
	}
	  const getXPath = (element) => {
        if (element.id !== '') return 'id("' + element.id + '")';
        if (element === document.body) return element.tagName;

        let ix = 0;
        let siblings = element.parentNode.childNodes;
        for (let i = 0; i < siblings.length; i++) {
            let sibling = siblings[i];
            if (sibling === element) return getXPath(element.parentNode) + '/' + element.tagName + '[' + (ix + 1) + ']';
            if (sibling.nodeType === 1 && sibling.tagName === element.tagName) ix++;
        }
    }


   window.onerror = function(message, sourcefile, lineno, colno) {
      try {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'error',
          payload: String(message) + ' @ ' + String(sourcefile) + ':' + String(lineno) + ':' + String(colno)
        }));
      } catch (error) {}
      return true;
    };
`
