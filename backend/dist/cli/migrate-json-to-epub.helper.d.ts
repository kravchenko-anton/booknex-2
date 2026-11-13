import { z } from 'zod';
import { StoredEBookSchema } from '../shared/validation/ebook/ebook.schema.js';
export interface MigrateBookInput {
    id: string;
    slug: string;
    title: string;
    description: string;
    picture: string;
    ebook: string;
    authorName: string;
}
export interface BookImageAsset {
    zipPath: string;
    opfHref: string;
    id: string;
    mediaType: string;
    bytes: Buffer;
    oldStoragePath: string | null;
}
export interface ConvertJsonToEpubResult {
    epubBuffer: Buffer;
    chaptersCount: number;
    embeddedImagesCount: number;
    oldImagePaths: string[];
}
export declare function isJsonEbookPath(ebookPath: string): boolean;
export declare function extractStorageRelativePath(rawPathOrUrl: string): string | null;
export declare function resolveInsideStorage(storagePath: string, relativeStoragePath: string): string | null;
export declare function readStoredEbookJson(storagePath: string, ebookPath: string): Promise<{
    sections: {
        title: string;
        id: string;
        chapters: {
            name: string;
            text: string;
            id: string;
            readingTime: number;
            romanNumber: string;
        }[];
    }[];
    oldJsonStoragePath: string | null;
}>;
export declare function convertStoredBookJsonToEpub(params: {
    book: MigrateBookInput;
    sections: z.infer<typeof StoredEBookSchema>[];
    storagePath: string;
    onWarning?: (message: string) => void;
}): Promise<ConvertJsonToEpubResult>;
export interface MigrationDatabaseClient {
    findAllBooks(): Promise<MigrateBookInput[]>;
    updateBookEbook(bookId: string, newEbookPath: string): Promise<void>;
}
export interface MigrationSummary {
    totalBooks: number;
    migrated: number;
    skipped: number;
    failed: number;
    deletedJsonFiles: number;
    deletedImageFiles: number;
}
export declare function safeDeleteStorageFile(storagePath: string, relativePath: string): Promise<boolean>;
export declare function migrateStoredBooksToEpub(options: {
    db: MigrationDatabaseClient;
    storagePath: string;
    dryRun?: boolean;
    log?: (message: string) => void;
    warn?: (message: string) => void;
}): Promise<MigrationSummary>;
