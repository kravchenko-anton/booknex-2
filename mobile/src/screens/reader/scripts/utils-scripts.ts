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
    if (walker.currentNode === node) {
      found = true;
      break;
    }
    chars += walker.currentNode.textContent.length;
  }
  return found ? chars : -1;
}

var slugify = function (textContent) {
  return String(textContent || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
};

function getReaderScrollTop() {
  return Math.max(
    0,
    window.scrollY ||
      window.pageYOffset ||
      (document.documentElement ? document.documentElement.scrollTop : 0) ||
      (document.body ? document.body.scrollTop : 0) ||
      (document.scrollingElement ? document.scrollingElement.scrollTop : 0) ||
      0
  );
}

function getReaderScrollHeight() {
  return Math.max(
    document.documentElement ? document.documentElement.scrollHeight : 0,
    document.body ? document.body.scrollHeight : 0,
    document.scrollingElement ? document.scrollingElement.scrollHeight : 0
  );
}

function setReaderScrollTop(targetTop) {
  var maxTop = Math.max(0, getReaderScrollHeight() - window.innerHeight);
  var safeTop = Math.min(maxTop, Math.max(0, Math.round(Number(targetTop) || 0)));
  window.scrollTo({ top: safeTop, left: 0, behavior: 'auto' });
  window.scrollTo(0, safeTop);
  if (document.scrollingElement) document.scrollingElement.scrollTop = safeTop;
  if (document.documentElement) document.documentElement.scrollTop = safeTop;
  if (document.body) document.body.scrollTop = safeTop;
  if (typeof window.__syncAutoScrollTop === 'function') {
    window.__syncAutoScrollTop(safeTop);
  }
  return safeTop;
}

function getElementDocumentTop(element) {
  if (!element) return 0;
  var scrollY = getReaderScrollTop();
  var probe = element;
  var rect = probe.getBoundingClientRect ? probe.getBoundingClientRect() : null;
  if (rect && (rect.height > 0 || rect.top !== 0 || rect.left !== 0)) {
    return rect.top + scrollY;
  }
  // Empty inline anchors (<a id="..."></a>) can report zero rect in some engines; check parent/next.
  var fallback = element.nextElementSibling || element.parentElement;
  if (fallback && fallback.getBoundingClientRect) {
    var fallbackRect = fallback.getBoundingClientRect();
    if (fallbackRect && (fallbackRect.height > 0 || fallbackRect.top !== 0)) {
      return fallbackRect.top + scrollY;
    }
  }
  var offsetTop = 0;
  var cur = element;
  while (cur) {
    offsetTop += cur.offsetTop || 0;
    cur = cur.offsetParent;
  }
  return offsetTop;
}

function findChapterElement(link) {
  var cleanId = String(link || '').replace(/^#/, '').trim();
  if (!cleanId) return null;
  var byId = document.getElementById(cleanId);
  if (byId) return byId;
  try {
    if (window.CSS && typeof window.CSS.escape === 'function') {
      var bySelector = document.querySelector('[id="' + window.CSS.escape(cleanId) + '"]');
      if (bySelector) return bySelector;
    }
  } catch (e) {}
  var candidates = document.querySelectorAll('[id],[name]');
  for (var i = 0; i < candidates.length; i++) {
    var el = candidates[i];
    if (el.id === cleanId || el.getAttribute('name') === cleanId) {
      return el;
    }
  }
  return null;
}

function scrollToChapter(link) {
  var cleanId = String(link || '').replace(/^#/, '').trim();
  var target = findChapterElement(cleanId);
  if (!target) return false;
  var docTop = getElementDocumentTop(target);
  var readerContent = document.getElementById('reader-content');
  var topPadding = readerContent
    ? parseFloat(window.getComputedStyle(readerContent).paddingTop || '0') || 0
    : 0;
  var clearance = Math.min(64, Math.max(20, Math.round(topPadding * 0.6)));
  var targetY = docTop <= topPadding + 24 ? 0 : Math.max(0, Math.round(docTop - clearance));
  setReaderScrollTop(targetY);
  if (typeof target.scrollIntoView === 'function' && Math.abs(getReaderScrollTop() - targetY) > 40) {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
  if (typeof recalculateReadingProgress === 'function') {
    requestAnimationFrame(function () {
      recalculateReadingProgress(cleanId);
    });
    setTimeout(function () {
      recalculateReadingProgress(cleanId);
    }, 80);
  }
  return true;
}

function removeAllTextSelection() {
  var selection = window.getSelection && window.getSelection();
  if (selection && selection.removeAllRanges) {
    selection.removeAllRanges();
  }
}

function scrollToProgress(progress) {
  var ratio = Number(progress);
  var safeRatio = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
  var scrollableHeight = Math.max(0, getReaderScrollHeight() - window.innerHeight);
  var scrollTop = Math.max(0, scrollableHeight * safeRatio);
  setReaderScrollTop(scrollTop);
  if (typeof recalculateReadingProgress === 'function') {
    requestAnimationFrame(function () {
      recalculateReadingProgress();
    });
    setTimeout(function () {
      recalculateReadingProgress();
    }, 80);
  }
}

function getXPath(element) {
  if (!element) return '';
  if (element.id !== '') return 'id("' + element.id + '")';
  if (element === document.body) return element.tagName;
  if (!element.parentNode) return element.tagName || '';
  var ix = 0;
  var siblings = element.parentNode.childNodes;
  for (var i = 0; i < siblings.length; i++) {
    var sibling = siblings[i];
    if (sibling === element) {
      return getXPath(element.parentNode) + '/' + element.tagName + '[' + (ix + 1) + ']';
    }
    if (sibling.nodeType === 1 && sibling.tagName === element.tagName) ix++;
  }
  return '';
}

(function () {
  if (window.__readerLinkInterceptorInstalled) return;
  window.__readerLinkInterceptorInstalled = true;
  document.addEventListener('click', function (event) {
    var rawTarget = event.target;
    var el = rawTarget && rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
    var anchor = el && el.closest ? el.closest('a[href]') : null;
    if (!anchor) return;
    var selection = window.getSelection && window.getSelection();
    if (selection && selection.toString && selection.toString().trim().length > 0) {
      return;
    }
    var rawHref = (anchor.getAttribute('href') || '').trim();
    if (!rawHref) return;
    event.preventDefault();
    event.stopPropagation();
    if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: 'link-press',
        payload: {
          href: rawHref,
          text: (anchor.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 120)
        }
      }));
    }
  }, true);
})();

window.onerror = function (message, sourcefile, lineno, colno) {
  try {
    window.ReactNativeWebView.postMessage(JSON.stringify({
      type: 'error',
      payload: String(message) + ' @ ' + String(sourcefile) + ':' + String(lineno) + ':' + String(colno)
    }));
  } catch (error) {}
  return true;
};
`
