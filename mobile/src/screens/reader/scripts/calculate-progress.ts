export const calculateProgress = `
	 const currentScrollPosition = window.scrollY || window.pageYOffset || 0;
	 const scrollableHeight = Math.max(
	 	document.documentElement.scrollHeight,
	 	document.body.scrollHeight
	 ) - window.innerHeight;
	 let progress = 0;
	 if (scrollableHeight > 0) {
	 	progress = (currentScrollPosition / scrollableHeight) * 100;
	 }
	 if (!Number.isFinite(progress)) progress = 0;
	 progress = Math.min(100, Math.max(0, progress));

	 let chapters = Array.from(document.querySelectorAll('[data-reader-chapter="1"]'));
	 if (chapters.length === 0) {
	 	chapters = Array.from(document.querySelectorAll('section[data-epub-spine="1"]'));
	 }
	 if (chapters.length === 0) {
	 	chapters = Array.from(document.querySelectorAll('section'));
	 }
	 chapters = chapters.filter(chapter => chapter.id);
			 let currentChapterProgress = 0;
			 let currentChapter = 0;
			  let currentChapterLink = '';
			  let currentChapterTitle = '';
			  chapters.forEach((chapter, index) => {
         const chapterStart = chapter.offsetTop - 1;
         const chapterEnd = chapterStart + chapter.clientHeight;
         const chapterSpan = chapterEnd - chapterStart;
         let chapterProgress = 0;
         if (chapterSpan > 0) {
         	chapterProgress = ((currentScrollPosition - chapterStart) / chapterSpan) * 100;
         }
         const chapterTitle = chapter.getAttribute('data-title') || '';
         if (chapterProgress >= 0 && chapterProgress <= 100) {
          currentChapterProgress = Math.min(100, Math.max(0, chapterProgress));
          currentChapterTitle = chapterTitle;
          currentChapter = index;
          currentChapterLink = chapter.id;
         }
        });

   window.ReactNativeWebView.postMessage(JSON.stringify({
     type: "scroll",
     payload: {
       scrollTop: currentScrollPosition,
       progress: progress,
       chapter: {
        chapterLink: chapters[currentChapter] ? chapters[currentChapter].id : currentChapterLink,
        chapterProgress: currentChapterProgress,
        chapterTitle: currentChapterTitle
       }
     }
   }));
`
export const scrollCalculateProgress = `
let timerId;

window.addEventListener('scroll', function() {
 clearTimeout(timerId);

 timerId = setTimeout(() => {
  ${calculateProgress}
 }, 120);
}, { passive: true });
`
