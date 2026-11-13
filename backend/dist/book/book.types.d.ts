import { UpdateBookDto } from './book.dto.js';
declare const UpdateBookDtoExtended_base: import("@nestjs/common").Type<Pick<UpdateBookDto, "description" | "title" | "picture" | "rating" | "isPublic">>;
export declare class UpdateBookDtoExtended extends UpdateBookDtoExtended_base {
    ebook?: string;
    pagesCount?: number;
    slug?: string;
    author?: {
        connect: {
            id: string;
        };
    };
    readingTime?: number;
    chapters?: number;
    genres?: {
        set: {
            id: string;
        }[];
    };
    mainGenre?: {
        connect: {
            id: string;
        };
    };
}
export {};
