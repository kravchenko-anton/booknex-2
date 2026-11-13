export type StorageFolder = 'ebooks' | 'booksCovers' | 'imagesInBook';
export declare function uploadToStorage({ storagePath, folder, file, fileName }: {
    storagePath: string;
    folder: StorageFolder;
    file: Buffer;
    fileName: string;
}): Promise<{
    name: string;
}>;
