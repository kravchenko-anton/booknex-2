import type { EBookPayloadType } from '../../shared/validation/ebook/ebook.schema.js';
import type { StoredEBook } from '../ebook/ebook.dto.js';
export declare const wordsPerMinute = 200;
export declare const charactersPerPage = 2000;
export declare const useEbookCalculation: (ebooks: EBookPayloadType[]) => {
    readingTime: number;
    uploadedEbook: StoredEBook[];
    pagesCount: number;
    chaptersCount: number;
};
