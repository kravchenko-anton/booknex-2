import { BookTemplateCatalogOutput, UnfoldOutput } from './parser.dto.js';
import type { UploadedFile as UploadedFileType } from '../types/uploaded-file.js';
import { BookTemplate, ParserDto } from './parser.dto.js';
import { ParserService } from './parser.service.js';
export declare class ParserController {
    private readonly parserService;
    constructor(parserService: ParserService);
    catalog(searchTerm: string, page: number): Promise<BookTemplateCatalogOutput>;
    bySlug(slug: string): Promise<BookTemplate>;
    parse(dto: ParserDto): Promise<void>;
    unfold(file: UploadedFileType): Promise<UnfoldOutput>;
    remove(slug: string): Promise<{
        id: string;
        description: string;
        title: string;
        picture: string;
        author: string;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
