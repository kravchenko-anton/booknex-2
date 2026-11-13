import 'dotenv/config';
import { JSDOM } from 'jsdom';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { setupGenres } from '../genre/base.genre.js';
import { useEbookCalculation } from '../book/helpers/get-ebook.js';
import { getEbook } from '../parser/helpers/unfold-ebook.js';
import { slugify } from '../shared/helpers/slugify.js';
import { mapSubjectsToGenreNames } from './se-genre-map.js';
import { uploadToStorage } from './se-storage.js';
const SE_ORIGIN = 'https://standardebooks.org';
const TARGET_COUNT = 100;
const LIST_FETCH_LIMIT = 130;
const CONCURRENCY = 1;
const USER_AGENT = 'BooknexImporter/1.0 (+https://booknex-2-production.up.railway.app; catalog seed)';
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function retryDelay(status, attempt) {
    const wait = status === 429 ? 20_000 * attempt : 1500 * attempt;
    console.log(`[se-import] ${status}, retry ${attempt} in ${wait}ms`);
    await sleep(wait);
}
async function fetchText(url, attempt = 1) {
    const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' }
    });
    if (!response.ok) {
        if (attempt < 8 && (response.status === 429 || response.status >= 500)) {
            await retryDelay(response.status, attempt);
            return fetchText(url, attempt + 1);
        }
        throw new Error(`GET ${url} → ${response.status}`);
    }
    return response.text();
}
async function fetchBuffer(url, attempt = 1) {
    const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        redirect: 'follow'
    });
    if (!response.ok) {
        if (attempt < 8 && (response.status === 429 || response.status >= 500)) {
            await retryDelay(response.status, attempt);
            return fetchBuffer(url, attempt + 1);
        }
        throw new Error(`GET ${url} → ${response.status}`);
    }
    const type = response.headers.get('content-type') || '';
    const buffer = Buffer.from(await response.arrayBuffer());
    if (type.includes('text/html') && url.includes('.epub')) {
        throw new Error(`EPUB URL returned HTML instead of file: ${url}`);
    }
    return buffer;
}
function stripHtml(html) {
    const dom = new JSDOM(`<body>${html}</body>`);
    return (dom.window.document.body.textContent || '')
        .replace(/\s+/g, ' ')
        .trim();
}
function clampDescription(text) {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (cleaned.length >= 10 && cleaned.length <= 1000)
        return cleaned;
    if (cleaned.length > 1000)
        return cleaned.slice(0, 997).trimEnd() + '...';
    return `${cleaned} Classic literature from Standard Ebooks.`.slice(0, 1000);
}
function keyPointsFromDescription(description) {
    const parts = description
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(Boolean);
    const points = parts.slice(0, 2);
    if (points.length === 0)
        return 'Public-domain classic curated by Standard Ebooks.';
    return points.join(' ');
}
function ratingForRank(index) {
    return Math.round((4.5 - index * 0.004) * 10) / 10;
}
function fileSlugFromPath(path) {
    return path.replace(/^\/ebooks\//, '').split('/').filter(Boolean).join('_');
}
async function fetchPopularList() {
    const entries = [];
    for (let page = 1; page <= 4 && entries.length < LIST_FETCH_LIMIT; page++) {
        const url = `${SE_ORIGIN}/ebooks?sort=popularity&view=list&per-page=60&page=${page}`;
        const html = await fetchText(url);
        const dom = new JSDOM(html);
        const items = [
            ...dom.window.document.querySelectorAll('li[typeof="schema:Book"]')
        ];
        for (const item of items) {
            const path = item.getAttribute('about') || '';
            const title = item.querySelector('[property="schema:name"]')?.textContent?.trim() ||
                '';
            const author = item.querySelector('p.author a')?.textContent?.trim() ||
                'Unknown Author';
            const subjects = [...item.querySelectorAll('.tags a')]
                .map(a => a.textContent?.trim() || '')
                .filter(Boolean);
            if (!path || !title)
                continue;
            if (entries.some(e => e.path === path))
                continue;
            entries.push({ path, title, author, subjects });
            if (entries.length >= LIST_FETCH_LIMIT)
                break;
        }
        await sleep(400);
    }
    return entries.slice(0, LIST_FETCH_LIMIT);
}
async function fetchBookMeta(entry) {
    const pageUrl = `${SE_ORIGIN}${entry.path}`;
    const html = await fetchText(pageUrl);
    const dom = new JSDOM(html);
    const descriptionHtml = dom.window.document.querySelector('[property="schema:description"]')
        ?.innerHTML ||
        dom.window.document
            .querySelector('meta[property="schema:abstract"]')
            ?.getAttribute('content') ||
        '';
    const description = clampDescription(stripHtml(descriptionHtml) || entry.title);
    const fileSlug = fileSlugFromPath(entry.path);
    const authorFromPage = dom.window.document
        .querySelector('[property="schema:author"] [property="schema:name"]')
        ?.textContent?.trim() || entry.author;
    const subjectsFromPage = [
        ...dom.window.document.querySelectorAll('ul.tags a')
    ]
        .map(a => a.textContent?.trim() || '')
        .filter(Boolean);
    return {
        ...entry,
        author: authorFromPage,
        subjects: subjectsFromPage.length ? subjectsFromPage : entry.subjects,
        description,
        fileSlug,
        epubUrl: `${pageUrl}/downloads/${fileSlug}.epub?source=download`,
        coverUrl: `${pageUrl}/downloads/cover.jpg`
    };
}
async function rewriteChapterImages(chapters, images, storagePath) {
    const idToPath = new Map();
    for (const image of images) {
        if (!image.id || image.id.startsWith('cover'))
            continue;
        const ext = (image.mimeType.split('/')[1] || 'jpeg').replace('jpeg', 'jpg');
        const fileName = `${image.href.split('/').pop() || image.id}.${ext}`;
        const { name } = await uploadToStorage({
            storagePath,
            folder: 'imagesInBook',
            file: Buffer.from(image.data, 'base64'),
            fileName
        });
        idToPath.set(image.id, name);
    }
    return chapters.map(chapter => {
        const dom = new JSDOM(chapter.text);
        for (const img of [...dom.window.document.querySelectorAll('img')]) {
            const id = img.getAttribute('id') || '';
            const path = idToPath.get(id);
            if (path) {
                img.setAttribute('src', path);
            }
            else {
                img.remove();
            }
        }
        return {
            ...chapter,
            text: dom.window.document.body?.innerHTML || chapter.text
        };
    });
}
async function ensureGenres(prisma) {
    for (const genre of setupGenres) {
        await prisma.genre.upsert({
            where: { name: genre.name },
            create: {
                name: genre.name,
                icon: genre.icon,
                emoji: ''
            },
            update: {
                icon: genre.icon
            }
        });
    }
    return prisma.genre.findMany();
}
async function pickMainGenreId(prisma, genreIds) {
    const main = await prisma.genre.findFirst({
        where: { id: { in: genreIds } },
        select: { id: true },
        orderBy: { mainBooks: { _count: 'asc' } }
    });
    if (!main)
        throw new Error('Could not pick main genre');
    return main.id;
}
async function upsertAuthor(prisma, name, picture, description) {
    const existing = await prisma.author.findUnique({ where: { name } });
    if (existing)
        return existing;
    return prisma.author.create({
        data: {
            name,
            picture,
            description: description.slice(0, 500) || `${name} — classic author.`
        }
    });
}
async function importOneBook({ prisma, storagePath, meta, rank, allGenres }) {
    let title = meta.title;
    const existingTitle = await prisma.book.findUnique({
        where: { title },
        select: { id: true }
    });
    if (existingTitle) {
        title = `${meta.title} — ${meta.author}`;
        const stillExists = await prisma.book.findUnique({
            where: { title },
            select: { id: true }
        });
        if (stillExists) {
            return { status: 'skipped', title };
        }
    }
    const [epubBuffer, coverBuffer] = await Promise.all([
        fetchBuffer(meta.epubUrl),
        fetchBuffer(meta.coverUrl)
    ]);
    const unfolded = await getEbook(epubBuffer);
    if (!unfolded.chapters?.length) {
        throw new Error('No chapters after unfold');
    }
    const chaptersWithImages = await rewriteChapterImages(unfolded.chapters, unfolded.images || [], storagePath);
    const { name: picture } = await uploadToStorage({
        storagePath,
        folder: 'booksCovers',
        file: coverBuffer,
        fileName: `${meta.fileSlug}-cover.jpg`
    });
    const ebookPayload = [
        {
            id: '1',
            title,
            chapters: chaptersWithImages
        }
    ];
    const { uploadedEbook, readingTime, pagesCount, chaptersCount } = useEbookCalculation(ebookPayload);
    const { name: ebookName } = await uploadToStorage({
        storagePath,
        folder: 'ebooks',
        file: Buffer.from(JSON.stringify(uploadedEbook)),
        fileName: `${title}.json`
    });
    const author = await upsertAuthor(prisma, meta.author, picture, `Author of ${title}. Source: Standard Ebooks.`);
    const genreNames = mapSubjectsToGenreNames(meta.subjects);
    const genres = allGenres.filter(g => genreNames.includes(g.name));
    if (genres.length < 2) {
        throw new Error(`Need ≥2 genres, got ${genres.map(g => g.name).join(',')}`);
    }
    const genreIds = genres.map(g => g.id);
    const mainGenreId = await pickMainGenreId(prisma, genreIds);
    const slugBase = slugify(title) || meta.fileSlug;
    let slug = slugBase;
    let slugSuffix = 1;
    while (await prisma.book.findUnique({ where: { slug }, select: { id: true } })) {
        slug = `${slugBase}-${slugSuffix++}`;
    }
    await prisma.book.create({
        data: {
            title,
            slug,
            description: meta.description,
            picture,
            ebook: ebookName,
            rating: Math.max(1, ratingForRank(rank)),
            keyPoints: keyPointsFromDescription(meta.description),
            readingTime,
            pagesCount,
            chapters: chaptersCount,
            isPublic: true,
            recommendable: true,
            author: { connect: { id: author.id } },
            mainGenre: { connect: { id: mainGenreId } },
            genres: { connect: genreIds.map(id => ({ id })) }
        }
    });
    return { status: 'imported', title, slug };
}
async function mapPool(items, concurrency, worker) {
    const results = new Array(items.length);
    let next = 0;
    async function run() {
        while (next < items.length) {
            const index = next++;
            results[index] = await worker(items[index], index);
        }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => run()));
    return results;
}
async function main() {
    const databaseUrl = process.env.DATABASE_URL;
    const storagePath = process.env.STORAGE_PATH || '.storage';
    if (!databaseUrl) {
        throw new Error('DATABASE_URL is required');
    }
    console.log(`[se-import] STORAGE_PATH=${storagePath}`);
    console.log(`[se-import] fetching top ${TARGET_COUNT} popular titles…`);
    const adapter = new PrismaPg({ connectionString: databaseUrl });
    const prisma = new PrismaClient({ adapter });
    try {
        await ensureGenres(prisma);
        const allGenres = await prisma.genre.findMany({
            select: { id: true, name: true }
        });
        const already = await prisma.book.count();
        console.log(`[se-import] books already in DB: ${already}`);
        if (already >= TARGET_COUNT) {
            console.log(`[se-import] already have ≥${TARGET_COUNT} books, nothing to do`);
            return;
        }
        const list = await fetchPopularList();
        console.log(`[se-import] discovered ${list.length} candidate titles`);
        const metas = [];
        for (const [index, entry] of list.entries()) {
            try {
                const meta = await fetchBookMeta(entry);
                metas.push(meta);
                console.log(`[se-import] meta ${index + 1}/${list.length}: ${meta.title}`);
            }
            catch (error) {
                console.error(`[se-import] meta failed for ${entry.path}`, error);
            }
            await sleep(300);
        }
        let imported = 0;
        let skipped = 0;
        let failed = 0;
        for (let index = 0; index < metas.length;) {
            const batch = metas.slice(index, index + CONCURRENCY);
            await Promise.all(batch.map(async (meta, batchOffset) => {
                const rank = index + batchOffset;
                const currentCount = already + imported;
                if (currentCount >= TARGET_COUNT)
                    return;
                try {
                    const result = await importOneBook({
                        prisma,
                        storagePath,
                        meta,
                        rank,
                        allGenres
                    });
                    if (result.status === 'skipped') {
                        skipped++;
                        console.log(`[se-import] skipped: ${result.title}`);
                    }
                    else {
                        imported++;
                        console.log(`[se-import] imported (${already + imported}/${TARGET_COUNT}): ${result.title} → ${result.slug}`);
                    }
                }
                catch (error) {
                    failed++;
                    console.error(`[se-import] failed: ${meta.title}`, error);
                }
            }));
            index += CONCURRENCY;
            if (already + imported >= TARGET_COUNT)
                break;
            await sleep(2500);
        }
        const finalCount = await prisma.book.count();
        console.log(`[se-import] done. imported=${imported} skipped=${skipped} failed=${failed} totalBooks=${finalCount}`);
    }
    finally {
        await prisma.$disconnect();
    }
}
main().catch(error => {
    console.error('[se-import] fatal', error);
    process.exit(1);
});
//# sourceMappingURL=import-standardebooks.js.map