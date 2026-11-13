export interface ExtractedEpubMetadata {
    title?: string;
    creator?: string;
    description?: string;
    coverBuffer: Buffer | null;
    readingTime: number;
    pagesCount: number;
    chaptersCount: number;
}
export declare function extractEpubMetadata(buffer: Buffer): Promise<ExtractedEpubMetadata>;
