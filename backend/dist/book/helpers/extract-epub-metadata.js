import epubModule from 'epub2';
const EPub = (epubModule.default ??
    epubModule);
const WORDS_PER_MINUTE = 200;
const CHARACTERS_PER_PAGE = 2000;
function stripHtmlTags(html) {
    return html
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
function parseEpubBuffer(buffer) {
    return new Promise((resolve, reject) => {
        let settled = false;
        const epub = new EPub(buffer, '/images/', '/chapters/');
        const finishReject = (error) => {
            if (settled)
                return;
            settled = true;
            reject(error instanceof Error ? error : new Error(String(error)));
        };
        const finishResolve = () => {
            if (settled)
                return;
            settled = true;
            resolve(epub);
        };
        epub.on('error', finishReject);
        epub.on('end', finishResolve);
        try {
            epub.parse();
        }
        catch (error) {
            finishReject(error);
        }
    });
}
async function readCoverBuffer(epub) {
    const images = epub.listImage() || [];
    const coverId = typeof epub.metadata?.cover === 'string' ? epub.metadata.cover : undefined;
    const candidate = (coverId && images.find(image => image.id === coverId)) ||
        images.find(image => image.id?.toLowerCase().includes('cover') ||
            image.href?.toLowerCase().includes('cover')) ||
        images[0];
    const targetId = candidate?.id || coverId;
    if (!targetId)
        return null;
    return new Promise(resolve => {
        try {
            epub.getImage(targetId, (error, data) => {
                if (error || !data) {
                    resolve(null);
                    return;
                }
                resolve(data);
            });
        }
        catch {
            resolve(null);
        }
    });
}
function readChapterText(epub, chapterId) {
    if (!chapterId)
        return Promise.resolve('');
    return new Promise(resolve => {
        try {
            epub.getChapter(chapterId, (error, text) => {
                if (error || !text) {
                    resolve('');
                    return;
                }
                resolve(text);
            });
        }
        catch {
            resolve('');
        }
    });
}
export async function extractEpubMetadata(buffer) {
    const epub = await parseEpubBuffer(buffer);
    const coverBuffer = await readCoverBuffer(epub);
    const chapterHtmls = await Promise.all((epub.flow || []).map(chapter => readChapterText(epub, chapter.id)));
    let chaptersCount = 0;
    let words = 0;
    let chars = 0;
    for (const html of chapterHtmls) {
        if (!html.trim())
            continue;
        chaptersCount += 1;
        const plain = stripHtmlTags(html);
        if (!plain)
            continue;
        chars += plain.length;
        words += plain.split(/\s+/).filter(Boolean).length;
    }
    const rawDescription = epub.metadata?.description
        ? stripHtmlTags(epub.metadata.description)
        : undefined;
    return {
        title: epub.metadata?.title?.trim() || undefined,
        creator: epub.metadata?.creator?.trim() || undefined,
        description: rawDescription || undefined,
        coverBuffer,
        chaptersCount,
        readingTime: chaptersCount > 0 ? Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)) : 0,
        pagesCount: chaptersCount > 0 ? Math.max(1, Math.ceil(chars / CHARACTERS_PER_PAGE)) : 0
    };
}
//# sourceMappingURL=extract-epub-metadata.js.map