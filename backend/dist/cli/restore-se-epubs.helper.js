import { JSDOM } from 'jsdom';
import { extractEpubMetadata } from '../book/helpers/extract-epub-metadata.js';
import { extractStorageRelativePath, safeDeleteStorageFile } from './migrate-json-to-epub.helper.js';
import { uploadToStorage } from './se-storage.js';
const SE_ORIGIN = 'https://standardebooks.org';
const DEFAULT_USER_AGENT = 'BooknexRestorer/1.0 (+https://booknex-2-production.up.railway.app; epub catalog restore)';
export function normalizeMatchText(value) {
    return value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[’'`"]/g, '')
        .replace(/[\u2014\u2013\-_/:;,.!?()[\]{}]/g, ' ')
        .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
export function stripTrailingAuthorSuffix(title, authorName) {
    const trimmed = title.trim();
    const dashSplit = trimmed.split(/\s+[\u2014\u2013-]\s+/);
    if (dashSplit.length >= 2) {
        const tail = dashSplit[dashSplit.length - 1] || '';
        if (authorName && authorsMatch(authorName, tail)) {
            return dashSplit.slice(0, -1).join(' ').trim();
        }
        if (dashSplit.length === 2 && tail.split(/\s+/).length <= 5) {
            return dashSplit[0].trim();
        }
    }
    return trimmed;
}
function stripSubtitle(title) {
    return title.split(/[:;]/)[0]?.trim() || title.trim();
}
function isUnknownAuthor(normalizedAuthor) {
    return (!normalizedAuthor ||
        normalizedAuthor === 'unknown' ||
        normalizedAuthor === 'unknown author');
}
export function authorsMatch(bookAuthor, candidateAuthor) {
    const normBook = normalizeMatchText(bookAuthor);
    const normCandidate = normalizeMatchText(candidateAuthor);
    if (isUnknownAuthor(normBook) || isUnknownAuthor(normCandidate)) {
        return false;
    }
    if (normBook === normCandidate)
        return true;
    const tokensA = normBook.split(' ').filter(Boolean);
    const tokensB = normCandidate.split(' ').filter(Boolean);
    if (tokensA.length === 0 || tokensB.length === 0)
        return false;
    const [shorter, longer] = tokensA.length <= tokensB.length ? [tokensA, tokensB] : [tokensB, tokensA];
    const longerSet = new Set(longer);
    if (shorter.length === 1) {
        return shorter[0] === longer[0] || shorter[0] === longer[longer.length - 1];
    }
    return shorter.every(token => longerSet.has(token));
}
export function fileSlugFromSePath(path) {
    return path.replace(/^\/ebooks\//, '').split('/').filter(Boolean).join('_');
}
export function parseStandardEbooksListHtml(html) {
    const dom = new JSDOM(html);
    const items = [
        ...dom.window.document.querySelectorAll('li[typeof="schema:Book"]')
    ];
    const entries = [];
    for (const item of items) {
        const path = item.getAttribute('about')?.trim() || '';
        const title = item.querySelector('[property="schema:name"]')?.textContent?.trim() || '';
        const author = [...item.querySelectorAll('p.author a')]
            .map(a => a.textContent?.trim() || '')
            .filter(Boolean)
            .join(' & ') || 'Unknown Author';
        if (!path || !title)
            continue;
        const fileSlug = fileSlugFromSePath(path);
        if (!fileSlug)
            continue;
        if (entries.some(e => e.path === path))
            continue;
        entries.push({
            path,
            title,
            author,
            fileSlug,
            epubUrl: `${SE_ORIGIN}${path}/downloads/${fileSlug}.epub?source=download`
        });
    }
    return entries;
}
function scoreCatalogMatch(book, candidate) {
    const rawNormTitle = normalizeMatchText(book.title);
    const cleanTitle = stripTrailingAuthorSuffix(book.title, book.authorName);
    const normCleanTitle = normalizeMatchText(cleanTitle);
    const normBaseTitle = normalizeMatchText(stripSubtitle(cleanTitle));
    const normSeTitle = normalizeMatchText(candidate.title);
    const normSeBaseTitle = normalizeMatchText(stripSubtitle(candidate.title));
    const normSeCombined = normalizeMatchText(`${candidate.title} ${candidate.author}`);
    const titleExact = Boolean(normSeTitle) &&
        (rawNormTitle === normSeTitle ||
            normCleanTitle === normSeTitle ||
            rawNormTitle === normSeCombined);
    const titleBaseMatch = Boolean(normBaseTitle) &&
        Boolean(normSeBaseTitle) &&
        (normCleanTitle === normSeBaseTitle ||
            normBaseTitle === normSeTitle ||
            normBaseTitle === normSeBaseTitle);
    const authorMatched = authorsMatch(book.authorName, candidate.author);
    const authorMissing = isUnknownAuthor(normalizeMatchText(book.authorName));
    const relEbook = extractStorageRelativePath(book.ebook) || '';
    const slugHint = Boolean(candidate.fileSlug) &&
        relEbook.toLowerCase().includes(candidate.fileSlug.toLowerCase());
    if (titleExact && authorMatched) {
        return slugHint ? 120 : 100;
    }
    if (titleBaseMatch && authorMatched) {
        return slugHint ? 95 : 80;
    }
    if (titleExact && slugHint) {
        return 75;
    }
    if (titleExact && authorMissing) {
        return 50;
    }
    return 0;
}
export function findBestCatalogMatch(book, candidates) {
    let bestScore = 0;
    let bestCount = 0;
    let bestEntry = null;
    for (const candidate of candidates) {
        const score = scoreCatalogMatch(book, candidate);
        if (score <= 0)
            continue;
        if (score > bestScore) {
            bestScore = score;
            bestCount = 1;
            bestEntry = candidate;
        }
        else if (score === bestScore && candidate.path !== bestEntry?.path) {
            bestCount += 1;
        }
    }
    if (bestScore > 0 && bestScore < 75 && bestCount > 1) {
        return null;
    }
    return bestEntry;
}
function sleep(ms) {
    if (ms <= 0)
        return Promise.resolve();
    return new Promise(resolve => setTimeout(resolve, ms));
}
function parseRetryAfterMs(headerValue) {
    if (!headerValue)
        return null;
    const seconds = Number(headerValue);
    if (Number.isFinite(seconds) && seconds > 0) {
        return Math.ceil(seconds * 1000);
    }
    return null;
}
function isZipBuffer(buffer) {
    return (buffer.length >= 4 &&
        buffer[0] === 0x50 &&
        buffer[1] === 0x4b);
}
export function createStandardEbooksFetcher(options) {
    const maxPopularPages = options?.maxPopularPages ?? 5;
    const perPage = options?.perPage ?? 60;
    const politeDelayMs = options?.politeDelayMs ?? 450;
    const userAgent = options?.userAgent ?? DEFAULT_USER_AGENT;
    const log = options?.log ?? console.log;
    async function fetchWithRetry(url, accept, attempt = 1) {
        const response = await fetch(url, {
            headers: { 'User-Agent': userAgent, Accept: accept },
            redirect: 'follow'
        });
        if (!response.ok &&
            attempt < 7 &&
            (response.status === 429 || response.status >= 500)) {
            const retryAfter = parseRetryAfterMs(response.headers.get('retry-after'));
            const waitMs = retryAfter ?? (response.status === 429 ? 20_000 * attempt : 1500 * attempt);
            log(`[restore:se-epubs] HTTP ${response.status} on ${url}, retry #${attempt} in ${waitMs}ms`);
            await sleep(waitMs);
            return fetchWithRetry(url, accept, attempt + 1);
        }
        return response;
    }
    async function fetchHtml(url) {
        const response = await fetchWithRetry(url, 'text/html');
        if (!response.ok) {
            throw new Error(`GET ${url} -> ${response.status}`);
        }
        return response.text();
    }
    async function fetchEpubBytes(url) {
        const response = await fetchWithRetry(url, 'application/epub+zip,application/octet-stream,*/*');
        if (!response.ok) {
            const error = new Error(`GET ${url} -> ${response.status}`);
            error.status = response.status;
            throw error;
        }
        const contentType = response.headers.get('content-type')?.toLowerCase() || '';
        const buffer = Buffer.from(await response.arrayBuffer());
        if (contentType.includes('text/html') || !isZipBuffer(buffer)) {
            throw new Error(`EPUB download did not return a valid ZIP archive: ${url}`);
        }
        return buffer;
    }
    return {
        async fetchPopularCatalog() {
            const collected = [];
            const seen = new Set();
            for (let page = 1; page <= maxPopularPages; page++) {
                const url = `${SE_ORIGIN}/ebooks?sort=popularity&view=list&per-page=${perPage}&page=${page}`;
                const html = await fetchHtml(url);
                const pageEntries = parseStandardEbooksListHtml(html);
                if (pageEntries.length === 0)
                    break;
                for (const entry of pageEntries) {
                    if (seen.has(entry.path))
                        continue;
                    seen.add(entry.path);
                    collected.push(entry);
                }
                if (pageEntries.length < perPage)
                    break;
                await sleep(politeDelayMs);
            }
            return collected;
        },
        async searchCatalog(query) {
            const trimmed = query.trim();
            if (!trimmed)
                return [];
            const url = `${SE_ORIGIN}/ebooks?query=${encodeURIComponent(trimmed)}&view=list`;
            const html = await fetchHtml(url);
            await sleep(politeDelayMs);
            return parseStandardEbooksListHtml(html);
        },
        async downloadEpub(entry) {
            try {
                const buf = await fetchEpubBytes(entry.epubUrl);
                await sleep(politeDelayMs);
                return buf;
            }
            catch (error) {
                const status = error?.status;
                if (status !== 404) {
                    throw error;
                }
                const pageHtml = await fetchHtml(`${SE_ORIGIN}${entry.path}`);
                const dom = new JSDOM(pageHtml);
                const href = dom.window.document
                    .querySelector('a.epub[href], a[href*=".epub"]')
                    ?.getAttribute('href') || '';
                if (!href)
                    throw error;
                const resolvedUrl = href.startsWith('http')
                    ? href
                    : `${SE_ORIGIN}${href.startsWith('/') ? '' : '/'}${href}`;
                const buf = await fetchEpubBytes(resolvedUrl);
                await sleep(politeDelayMs);
                return buf;
            }
        }
    };
}
export async function restoreStandardEbooksCatalog({ db, storagePath, fetcher = createStandardEbooksFetcher(), dryRun = false, onlySlug, limit, log = console.log, warn = console.warn }) {
    const allBooks = await db.findAllBooks();
    const eligibleBooks = allBooks.filter(book => {
        if (book.ownerId !== null || !book.isPublic)
            return false;
        if (onlySlug && book.slug !== onlySlug)
            return false;
        return true;
    });
    let popularCatalog = null;
    const searchCache = new Map();
    async function ensurePopularCatalog() {
        if (!popularCatalog) {
            popularCatalog = await fetcher.fetchPopularCatalog();
        }
        return popularCatalog;
    }
    async function matchBookToSeCatalog(book) {
        const popular = await ensurePopularCatalog();
        const directMatch = findBestCatalogMatch(book, popular);
        if (directMatch)
            return directMatch;
        const cleanTitle = stripTrailingAuthorSuffix(book.title, book.authorName);
        const queries = [
            cleanTitle,
            !isUnknownAuthor(normalizeMatchText(book.authorName))
                ? `${cleanTitle} ${book.authorName}`
                : ''
        ].filter(Boolean);
        for (const rawQuery of queries) {
            const cacheKey = normalizeMatchText(rawQuery);
            if (!cacheKey)
                continue;
            let results = searchCache.get(cacheKey);
            if (!results) {
                results = await fetcher.searchCatalog(rawQuery);
                searchCache.set(cacheKey, results);
            }
            const matched = findBestCatalogMatch(book, results);
            if (matched)
                return matched;
        }
        return null;
    }
    let restored = 0;
    const skipped = allBooks.length - eligibleBooks.length;
    let unmatched = 0;
    let failed = 0;
    let deletedOldFiles = 0;
    const oldPathsToDelete = new Set();
    const booksToProcess = typeof limit === 'number' && limit > 0
        ? eligibleBooks.slice(0, limit)
        : eligibleBooks;
    for (const book of booksToProcess) {
        try {
            const matched = await matchBookToSeCatalog(book);
            if (!matched) {
                unmatched += 1;
                warn(`[restore:se-epubs] no Standard Ebooks match for "${book.slug}" (${book.title} — ${book.authorName})`);
                continue;
            }
            if (dryRun) {
                log(`[restore:se-epubs][dry-run] ${book.slug} -> ${matched.epubUrl} (current: ${book.ebook})`);
                restored += 1;
                continue;
            }
            const epubBuffer = await fetcher.downloadEpub(matched);
            const metadata = await extractEpubMetadata(epubBuffer);
            if (metadata.chaptersCount <= 0) {
                throw new Error('Downloaded EPUB contains no readable chapters');
            }
            const oldRelativePath = extractStorageRelativePath(book.ebook);
            const { name: newEbookPath } = await uploadToStorage({
                storagePath,
                folder: 'ebooks',
                file: epubBuffer,
                fileName: `${matched.fileSlug}.epub`
            });
            await db.updateBookEpubMetadata(book.id, {
                ebook: newEbookPath,
                readingTime: metadata.readingTime,
                pagesCount: metadata.pagesCount,
                chapters: metadata.chaptersCount
            });
            restored += 1;
            if (oldRelativePath &&
                oldRelativePath !== newEbookPath &&
                !oldRelativePath.startsWith('booksCovers/')) {
                oldPathsToDelete.add(oldRelativePath);
            }
            log(`[restore:se-epubs] ${book.slug} -> ${newEbookPath} (${metadata.chaptersCount} chapters, ${metadata.readingTime}m)`);
        }
        catch (error) {
            failed += 1;
            warn(`[restore:se-epubs] failed for "${book.slug}": ${error instanceof Error ? error.message : String(error)}`);
        }
    }
    if (!dryRun && oldPathsToDelete.size > 0) {
        const remainingBooks = await db.findAllBooks();
        const stillReferencedEbooks = new Set(remainingBooks
            .map(b => extractStorageRelativePath(b.ebook))
            .filter((v) => Boolean(v)));
        for (const relPath of oldPathsToDelete) {
            if (stillReferencedEbooks.has(relPath))
                continue;
            if (await safeDeleteStorageFile(storagePath, relPath)) {
                deletedOldFiles += 1;
            }
        }
    }
    return {
        totalBooks: allBooks.length,
        eligibleBooks: eligibleBooks.length,
        restored,
        skipped,
        unmatched,
        failed,
        deletedOldFiles
    };
}
//# sourceMappingURL=restore-se-epubs.helper.js.map