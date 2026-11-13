import { readFile, rm } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';
import { z } from 'zod';
import { getFileUrl } from '../shared/api-config.js';
import { StoredEBookSchema } from '../shared/validation/ebook/ebook.schema.js';
import { uploadToStorage } from './se-storage.js';
const STORAGE_FOLDER_PREFIXES = ['ebooks/', 'imagesInBook/', 'booksCovers/'];
function escapeXml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}
function buildZipBuffer(entries) {
    const localChunks = [];
    const centralChunks = [];
    let offset = 0;
    for (const entry of entries) {
        const nameBytes = Buffer.from(entry.name, 'utf8');
        const useDeflate = entry.deflate !== false;
        const method = useDeflate ? 8 : 0;
        const payload = useDeflate ? deflateRawSync(entry.data) : entry.data;
        const crc = crc32(entry.data) >>> 0;
        const localHeader = Buffer.alloc(30 + nameBytes.length);
        localHeader.writeUInt32LE(0x04034b50, 0);
        localHeader.writeUInt16LE(20, 4);
        localHeader.writeUInt16LE(0x0800, 6);
        localHeader.writeUInt16LE(method, 8);
        localHeader.writeUInt16LE(0, 10);
        localHeader.writeUInt16LE(0, 12);
        localHeader.writeUInt32LE(crc, 14);
        localHeader.writeUInt32LE(payload.length, 18);
        localHeader.writeUInt32LE(entry.data.length, 22);
        localHeader.writeUInt16LE(nameBytes.length, 26);
        localHeader.writeUInt16LE(0, 28);
        nameBytes.copy(localHeader, 30);
        const centralHeader = Buffer.alloc(46 + nameBytes.length);
        centralHeader.writeUInt32LE(0x02014b50, 0);
        centralHeader.writeUInt16LE(20, 4);
        centralHeader.writeUInt16LE(20, 6);
        centralHeader.writeUInt16LE(0x0800, 8);
        centralHeader.writeUInt16LE(method, 10);
        centralHeader.writeUInt16LE(0, 12);
        centralHeader.writeUInt16LE(0, 14);
        centralHeader.writeUInt32LE(crc, 16);
        centralHeader.writeUInt32LE(payload.length, 20);
        centralHeader.writeUInt32LE(entry.data.length, 24);
        centralHeader.writeUInt16LE(nameBytes.length, 28);
        centralHeader.writeUInt16LE(0, 30);
        centralHeader.writeUInt16LE(0, 32);
        centralHeader.writeUInt16LE(0, 34);
        centralHeader.writeUInt16LE(0, 36);
        centralHeader.writeUInt32LE(0, 38);
        centralHeader.writeUInt32LE(offset, 42);
        nameBytes.copy(centralHeader, 46);
        localChunks.push(localHeader, payload);
        centralChunks.push(centralHeader);
        offset += localHeader.length + payload.length;
    }
    const centralDir = Buffer.concat(centralChunks);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);
    eocd.writeUInt16LE(0, 6);
    eocd.writeUInt16LE(entries.length, 8);
    eocd.writeUInt16LE(entries.length, 10);
    eocd.writeUInt32LE(centralDir.length, 12);
    eocd.writeUInt32LE(offset, 16);
    eocd.writeUInt16LE(0, 20);
    return Buffer.concat([...localChunks, centralDir, eocd]);
}
export function isJsonEbookPath(ebookPath) {
    return ebookPath.split('?')[0].split('#')[0].toLowerCase().endsWith('.json');
}
export function extractStorageRelativePath(rawPathOrUrl) {
    const cleaned = rawPathOrUrl.trim().split('?')[0].split('#')[0];
    if (!cleaned || cleaned.startsWith('data:'))
        return null;
    let candidate = cleaned;
    if (/^https?:\/\//i.test(candidate)) {
        try {
            candidate = new URL(candidate).pathname;
        }
        catch {
            return null;
        }
    }
    const decoded = (() => {
        try {
            return decodeURIComponent(candidate);
        }
        catch {
            return candidate;
        }
    })();
    const normalized = decoded.replace(/\\/g, '/').replace(/^\/+/, '');
    const withoutFilesPrefix = normalized.startsWith('files/')
        ? normalized.slice('files/'.length)
        : normalized;
    for (const prefix of STORAGE_FOLDER_PREFIXES) {
        const idx = withoutFilesPrefix.indexOf(prefix);
        if (idx !== -1) {
            return withoutFilesPrefix.slice(idx);
        }
    }
    return /^https?:\/\//i.test(cleaned) ? null : withoutFilesPrefix;
}
export function resolveInsideStorage(storagePath, relativeStoragePath) {
    const root = resolve(storagePath);
    const full = resolve(root, relativeStoragePath);
    const rel = relative(root, full);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) {
        return null;
    }
    return full;
}
function guessMimeAndExt(sourcePath, contentTypeHeader) {
    const mime = contentTypeHeader?.split(';')[0]?.trim().toLowerCase();
    if (mime === 'image/png')
        return { mediaType: 'image/png', ext: '.png' };
    if (mime === 'image/webp')
        return { mediaType: 'image/webp', ext: '.webp' };
    if (mime === 'image/gif')
        return { mediaType: 'image/gif', ext: '.gif' };
    if (mime === 'image/svg+xml')
        return { mediaType: 'image/svg+xml', ext: '.svg' };
    if (mime === 'image/jpeg' || mime === 'image/jpg') {
        return { mediaType: 'image/jpeg', ext: '.jpg' };
    }
    const ext = extname(sourcePath.split('?')[0].split('#')[0]).toLowerCase();
    if (ext === '.png')
        return { mediaType: 'image/png', ext: '.png' };
    if (ext === '.webp')
        return { mediaType: 'image/webp', ext: '.webp' };
    if (ext === '.gif')
        return { mediaType: 'image/gif', ext: '.gif' };
    if (ext === '.svg')
        return { mediaType: 'image/svg+xml', ext: '.svg' };
    return { mediaType: 'image/jpeg', ext: '.jpg' };
}
function parseDataImageUri(dataUri) {
    const match = dataUri.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/i);
    if (!match)
        return null;
    const mediaType = match[1].toLowerCase();
    const bytes = Buffer.from(match[2], 'base64');
    const { ext } = guessMimeAndExt('', mediaType);
    return { bytes, mediaType, ext };
}
async function readBinaryAsset(storagePath, source) {
    const trimmed = source.trim();
    if (!trimmed)
        return null;
    if (trimmed.startsWith('data:image/')) {
        const parsed = parseDataImageUri(trimmed);
        return parsed ? { ...parsed, oldStoragePath: null } : null;
    }
    const storageRel = extractStorageRelativePath(trimmed);
    if (storageRel) {
        const diskPath = resolveInsideStorage(storagePath, storageRel);
        if (diskPath) {
            try {
                const bytes = await readFile(diskPath);
                const { mediaType, ext } = guessMimeAndExt(storageRel);
                return {
                    bytes,
                    mediaType,
                    ext,
                    oldStoragePath: storageRel
                };
            }
            catch {
            }
        }
    }
    const remoteUrl = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : getFileUrl(storageRel || trimmed);
    try {
        const response = await fetch(remoteUrl);
        if (!response.ok)
            return null;
        const rawContentType = response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase() || '';
        if (rawContentType && !rawContentType.startsWith('image/')) {
            return null;
        }
        const bytes = Buffer.from(await response.arrayBuffer());
        const { mediaType, ext } = guessMimeAndExt(remoteUrl, response.headers.get('content-type'));
        return {
            bytes,
            mediaType,
            ext,
            oldStoragePath: storageRel
        };
    }
    catch {
        return null;
    }
}
export async function readStoredEbookJson(storagePath, ebookPath) {
    const storageRel = extractStorageRelativePath(ebookPath);
    let rawText = null;
    if (storageRel) {
        const diskPath = resolveInsideStorage(storagePath, storageRel);
        if (diskPath) {
            try {
                rawText = await readFile(diskPath, 'utf8');
            }
            catch {
                rawText = null;
            }
        }
    }
    if (rawText === null) {
        const url = getFileUrl(ebookPath);
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch JSON ebook (${response.status}) from ${url}`);
        }
        rawText = await response.text();
    }
    const json = JSON.parse(rawText);
    const parsed = z.array(StoredEBookSchema).safeParse(json);
    if (!parsed.success) {
        throw new Error(`Invalid stored JSON schema: ${parsed.error.message}`);
    }
    return {
        sections: parsed.data,
        oldJsonStoragePath: storageRel
    };
}
function normalizeChapterFragmentForXhtml(html) {
    let cleaned = html
        .replace(/<\?xml[\s\S]*?\?>/gi, '')
        .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
        .replace(/<\/?(?:html|head|body)\b[^>]*>/gi, '')
        .trim();
    cleaned = cleaned.replace(/<(br|hr|img|meta|link)\b([^>]*?)(?<!\/)>/gi, '<$1$2/>');
    return cleaned;
}
async function replaceAsync(input, regex, replacer) {
    const matches = [];
    regex.lastIndex = 0;
    let match;
    while ((match = regex.exec(input)) !== null) {
        matches.push({
            start: match.index,
            end: match.index + match[0].length,
            groups: match
        });
    }
    if (matches.length === 0)
        return input;
    const parts = [];
    let cursor = 0;
    for (const item of matches) {
        parts.push(input.slice(cursor, item.start));
        parts.push(await replacer(...item.groups));
        cursor = item.end;
    }
    parts.push(input.slice(cursor));
    return parts.join('');
}
function buildChapterXhtml(title, bodyHtml) {
    return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head>
    <meta charset="utf-8"/>
    <title>${escapeXml(title)}</title>
  </head>
  <body>
    ${bodyHtml}
  </body>
</html>
`;
}
export async function convertStoredBookJsonToEpub(params) {
    const { book, sections, storagePath, onWarning } = params;
    const flatChapters = sections.flatMap(section => section.chapters);
    if (flatChapters.length === 0) {
        throw new Error(`Book "${book.slug}" has 0 chapters in stored JSON`);
    }
    const imageCache = new Map();
    const images = [];
    const oldImagePaths = new Set();
    let imageCounter = 0;
    const ensureEmbeddedImage = async (rawSrc) => {
        const key = rawSrc.trim();
        if (!key)
            return null;
        const cached = imageCache.get(key);
        if (cached)
            return cached;
        const loaded = await readBinaryAsset(storagePath, key);
        if (!loaded) {
            onWarning?.(`[${book.slug}] could not load image "${key}"`);
            return null;
        }
        imageCounter += 1;
        const fileName = `img-${imageCounter}${loaded.ext}`;
        const asset = {
            id: `img-${imageCounter}`,
            opfHref: `images/${fileName}`,
            zipPath: `OEBPS/images/${fileName}`,
            mediaType: loaded.mediaType,
            bytes: loaded.bytes,
            oldStoragePath: loaded.oldStoragePath
        };
        imageCache.set(key, asset);
        images.push(asset);
        if (loaded.oldStoragePath &&
            loaded.oldStoragePath.startsWith('imagesInBook/')) {
            oldImagePaths.add(loaded.oldStoragePath);
        }
        return asset;
    };
    let coverAsset = null;
    if (book.picture) {
        const loadedCover = await readBinaryAsset(storagePath, book.picture);
        if (loadedCover) {
            coverAsset = {
                id: 'cover-image',
                opfHref: `images/cover${loadedCover.ext}`,
                zipPath: `OEBPS/images/cover${loadedCover.ext}`,
                mediaType: loadedCover.mediaType,
                bytes: loadedCover.bytes,
                oldStoragePath: null
            };
        }
    }
    const chapterEntries = [];
    for (let index = 0; index < flatChapters.length; index++) {
        const chapter = flatChapters[index];
        let html = chapter.text;
        html = await replaceAsync(html, /(<img\b[^>]*?(?<![A-Za-z0-9_-])src\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi, async (_full, prefix, dq, sq, bare) => {
            const rawSrc = dq ?? sq ?? bare ?? '';
            const asset = await ensureEmbeddedImage(rawSrc);
            if (!asset)
                return _full;
            return `${prefix}"../${asset.opfHref}"`;
        });
        html = await replaceAsync(html, /(<image\b[^>]*?(?<![A-Za-z0-9_-])(?:xlink:)?href\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi, async (_full, prefix, dq, sq, bare) => {
            const rawHref = dq ?? sq ?? bare ?? '';
            const asset = await ensureEmbeddedImage(rawHref);
            if (!asset)
                return _full;
            return `${prefix}"../${asset.opfHref}"`;
        });
        const normalizedBody = normalizeChapterFragmentForXhtml(html);
        const chapterNum = index + 1;
        const opfHref = `text/ch-${chapterNum}.xhtml`;
        chapterEntries.push({
            id: `ch-${chapterNum}`,
            title: chapter.name?.trim() || `Chapter ${chapterNum}`,
            opfHref,
            zipPath: `OEBPS/${opfHref}`,
            xhtml: buildChapterXhtml(chapter.name?.trim() || `Chapter ${chapterNum}`, normalizedBody)
        });
    }
    const manifestItems = [
        `    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
        `    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
        ...(coverAsset
            ? [
                `    <item id="${coverAsset.id}" href="${coverAsset.opfHref}" media-type="${coverAsset.mediaType}" properties="cover-image"/>`
            ]
            : []),
        ...images.map(img => `    <item id="${img.id}" href="${img.opfHref}" media-type="${img.mediaType}"/>`),
        ...chapterEntries.map(ch => `    <item id="${ch.id}" href="${ch.opfHref}" media-type="application/xhtml+xml"/>`)
    ];
    const spineItems = chapterEntries.map(ch => `    <itemref idref="${ch.id}"/>`);
    const opfXml = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">urn:booknex:${escapeXml(book.slug)}</dc:identifier>
    <dc:title>${escapeXml(book.title)}</dc:title>
    <dc:creator>${escapeXml(book.authorName || 'Unknown Author')}</dc:creator>
    <dc:language>en</dc:language>
    <dc:description>${escapeXml(book.description || '')}</dc:description>${coverAsset
        ? `\n    <meta name="cover" content="${coverAsset.id}"/>`
        : ''}
  </metadata>
  <manifest>
${manifestItems.join('\n')}
  </manifest>
  <spine toc="ncx">
${spineItems.join('\n')}
  </spine>
</package>
`;
    const navPoints = chapterEntries.map((ch, idx) => `    <navPoint id="navPoint-${idx + 1}" playOrder="${idx + 1}">
      <navLabel><text>${escapeXml(ch.title)}</text></navLabel>
      <content src="${ch.opfHref}"/>
    </navPoint>`);
    const ncxXml = `<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="urn:booknex:${escapeXml(book.slug)}"/>
  </head>
  <docTitle><text>${escapeXml(book.title)}</text></docTitle>
  <navMap>
${navPoints.join('\n')}
  </navMap>
</ncx>
`;
    const navListItems = chapterEntries.map(ch => `        <li><a href="${ch.opfHref}">${escapeXml(ch.title)}</a></li>`);
    const navXhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en">
  <head>
    <meta charset="utf-8"/>
    <title>${escapeXml(book.title)}</title>
  </head>
  <body>
    <nav epub:type="toc" id="toc">
      <h1>Table of Contents</h1>
      <ol>
${navListItems.join('\n')}
      </ol>
    </nav>
  </body>
</html>
`;
    const containerXml = `<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
`;
    const zipEntries = [
        {
            name: 'mimetype',
            data: Buffer.from('application/epub+zip', 'utf8'),
            deflate: false
        },
        {
            name: 'META-INF/container.xml',
            data: Buffer.from(containerXml, 'utf8')
        },
        {
            name: 'OEBPS/content.opf',
            data: Buffer.from(opfXml, 'utf8')
        },
        {
            name: 'OEBPS/toc.ncx',
            data: Buffer.from(ncxXml, 'utf8')
        },
        {
            name: 'OEBPS/nav.xhtml',
            data: Buffer.from(navXhtml, 'utf8')
        },
        ...(coverAsset
            ? [{ name: coverAsset.zipPath, data: coverAsset.bytes }]
            : []),
        ...images.map(img => ({ name: img.zipPath, data: img.bytes })),
        ...chapterEntries.map(ch => ({
            name: ch.zipPath,
            data: Buffer.from(ch.xhtml, 'utf8')
        }))
    ];
    return {
        epubBuffer: buildZipBuffer(zipEntries),
        chaptersCount: chapterEntries.length,
        embeddedImagesCount: images.length,
        oldImagePaths: [...oldImagePaths]
    };
}
export async function safeDeleteStorageFile(storagePath, relativePath) {
    const fullPath = resolveInsideStorage(storagePath, relativePath);
    if (!fullPath)
        return false;
    try {
        await rm(fullPath, { force: false });
        return true;
    }
    catch {
        return false;
    }
}
async function collectReferencedImagesInRemainingJson(storagePath, books) {
    const referenced = new Set();
    for (const book of books) {
        if (!isJsonEbookPath(book.ebook))
            continue;
        try {
            const { sections } = await readStoredEbookJson(storagePath, book.ebook);
            for (const section of sections) {
                for (const chapter of section.chapters) {
                    const matches = chapter.text.matchAll(/\b(?:src|(?:xlink:)?href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi);
                    for (const match of matches) {
                        const raw = match[1] ?? match[2] ?? match[3] ?? '';
                        const rel = extractStorageRelativePath(raw);
                        if (rel && rel.startsWith('imagesInBook/')) {
                            referenced.add(rel);
                        }
                    }
                }
            }
        }
        catch {
        }
    }
    return referenced;
}
export async function migrateStoredBooksToEpub(options) {
    const { db, storagePath, dryRun = false, log = console.log, warn = console.warn } = options;
    const allBooks = await db.findAllBooks();
    const jsonBooks = allBooks.filter(book => isJsonEbookPath(book.ebook));
    const skipped = allBooks.length - jsonBooks.length;
    let migrated = 0;
    let failed = 0;
    let deletedJsonFiles = 0;
    let deletedImageFiles = 0;
    const jsonPathsToDelete = new Set();
    const imagePathsToDelete = new Set();
    for (const book of jsonBooks) {
        try {
            const { sections, oldJsonStoragePath } = await readStoredEbookJson(storagePath, book.ebook);
            const converted = await convertStoredBookJsonToEpub({
                book,
                sections,
                storagePath,
                onWarning: warn
            });
            if (dryRun) {
                log(`[migrate:epub][dry-run] ${book.slug}: ${converted.chaptersCount} chapters, ${converted.embeddedImagesCount} images`);
                migrated += 1;
                continue;
            }
            const { name: newEbookPath } = await uploadToStorage({
                storagePath,
                folder: 'ebooks',
                file: converted.epubBuffer,
                fileName: `${book.slug}.epub`
            });
            await db.updateBookEbook(book.id, newEbookPath);
            book.ebook = newEbookPath;
            migrated += 1;
            if (oldJsonStoragePath && isJsonEbookPath(oldJsonStoragePath)) {
                jsonPathsToDelete.add(oldJsonStoragePath);
            }
            for (const imgPath of converted.oldImagePaths) {
                imagePathsToDelete.add(imgPath);
            }
            log(`[migrate:epub] ${book.slug} -> ${newEbookPath} (${converted.chaptersCount} chapters, ${converted.embeddedImagesCount} images)`);
        }
        catch (error) {
            failed += 1;
            warn(`[migrate:epub] failed for "${book.slug}": ${error instanceof Error ? error.message : String(error)}`);
        }
    }
    if (!dryRun) {
        const remainingBooks = await db.findAllBooks();
        const stillReferencedEbooks = new Set(remainingBooks
            .map(b => extractStorageRelativePath(b.ebook))
            .filter((v) => Boolean(v)));
        const stillReferencedImages = await collectReferencedImagesInRemainingJson(storagePath, remainingBooks);
        for (const jsonRelPath of jsonPathsToDelete) {
            if (stillReferencedEbooks.has(jsonRelPath))
                continue;
            if (await safeDeleteStorageFile(storagePath, jsonRelPath)) {
                deletedJsonFiles += 1;
            }
        }
        for (const imageRelPath of imagePathsToDelete) {
            if (stillReferencedImages.has(imageRelPath))
                continue;
            if (await safeDeleteStorageFile(storagePath, imageRelPath)) {
                deletedImageFiles += 1;
            }
        }
    }
    return {
        totalBooks: allBooks.length,
        migrated,
        skipped,
        failed,
        deletedJsonFiles,
        deletedImageFiles
    };
}
//# sourceMappingURL=migrate-json-to-epub.helper.js.map