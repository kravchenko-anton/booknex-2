import { CatalogOutput, CreateBookDto, FullBook, InfoBySlug, UpdateBookDto, UploadEpubOutput } from './book.dto.js';
import type { UploadedFile as UploadedFileType } from '../types/uploaded-file.js';
import { BookService } from './book.service.js';
export declare class BookController {
    private readonly bookService;
    constructor(bookService: BookService);
    infoBySlug(bookSlug: string, userId?: string): Promise<InfoBySlug>;
    uploadEpub(userId: string, file: UploadedFileType): Promise<UploadEpubOutput>;
    adminInfoById(id: string): Promise<FullBook>;
    catalog(searchTerm: string, page: number): Promise<CatalogOutput>;
    create(dto: CreateBookDto): Promise<void>;
    update(bookSlug: string, dto: UpdateBookDto): Promise<void>;
    remove(slug: string): Promise<void>;
}
