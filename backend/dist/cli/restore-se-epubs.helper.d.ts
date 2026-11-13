export interface RestoreCatalogBook {
    id: string;
    slug: string;
    title: string;
    authorName: string;
    ebook: string;
    isPublic: boolean;
    ownerId: string | null;
}
export interface RestoreDatabaseClient {
    findAllBooks(): Promise<RestoreCatalogBook[]>;
    updateBookEpubMetadata(bookId: string, data: {
        ebook: string;
        readingTime: number;
        pagesCount: number;
        chapters: number;
    }): Promise<void>;
}
export interface SeCatalogEntry {
    path: string;
    title: string;
    author: string;
    fileSlug: string;
    epubUrl: string;
}
export interface StandardEbooksFetcher {
    fetchPopularCatalog(): Promise<SeCatalogEntry[]>;
    searchCatalog(query: string): Promise<SeCatalogEntry[]>;
    downloadEpub(entry: SeCatalogEntry): Promise<Buffer>;
}
export interface RestoreCatalogSummary {
    totalBooks: number;
    eligibleBooks: number;
    restored: number;
    skipped: number;
    unmatched: number;
    failed: number;
    deletedOldFiles: number;
}
export declare function normalizeMatchText(value: string): string;
export declare function stripTrailingAuthorSuffix(title: string, authorName?: string): string;
export declare function authorsMatch(bookAuthor: string, candidateAuthor: string): boolean;
export declare function fileSlugFromSePath(path: string): string;
export declare function parseStandardEbooksListHtml(html: string): SeCatalogEntry[];
export declare function findBestCatalogMatch(book: RestoreCatalogBook, candidates: SeCatalogEntry[]): SeCatalogEntry | null;
export declare function createStandardEbooksFetcher(options?: {
    maxPopularPages?: number;
    perPage?: number;
    politeDelayMs?: number;
    userAgent?: string;
    log?: (message: string) => void;
}): StandardEbooksFetcher;
export declare function restoreStandardEbooksCatalog({ db, storagePath, fetcher, dryRun, onlySlug, limit, log, warn }: {
    db: RestoreDatabaseClient;
    storagePath: string;
    fetcher?: StandardEbooksFetcher;
    dryRun?: boolean;
    onlySlug?: string;
    limit?: number;
    log?: (message: string) => void;
    warn?: (message: string) => void;
}): Promise<RestoreCatalogSummary>;
