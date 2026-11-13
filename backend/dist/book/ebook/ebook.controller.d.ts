import { EbookOutput, StoredEBook } from './ebook.dto.js';
import { EbookService } from './ebook.service.js';
export declare class EbookController {
    private readonly ebookService;
    constructor(ebookService: EbookService);
    ebookBySlug(bookSlug: string, userId: string): Promise<EbookOutput>;
    storedEbookBySlug(bookSlug: string): Promise<StoredEBook[]>;
}
