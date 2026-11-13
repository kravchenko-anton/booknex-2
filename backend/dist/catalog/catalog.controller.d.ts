import { ShortBook } from '../book/book.dto.js';
import { FeaturedOutput } from './catalog.dto.js';
import { CatalogService } from './catalog.service.js';
export declare class CatalogController {
    private readonly catalogService;
    constructor(catalogService: CatalogService);
    search(query: string): Promise<ShortBook[]>;
    featured(userId: string): Promise<FeaturedOutput>;
    picksOfTheWeek(): Promise<ShortBook[]>;
}
