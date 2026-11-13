import { CreateBookDtoEbookInner } from './create-book-dto-ebook-inner.js';
import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
export interface UpdateBookDto {
    'title'?: string;
    'authorId': string;
    'description'?: string;
    'ebook'?: Array<CreateBookDtoEbookInner>;
    'isPublic'?: boolean;
    'recommendable'?: boolean;
    'rating'?: number;
    'picture'?: string;
    'genres'?: Array<UserCatalogOutputDataInnerSelectedGenresInner>;
}
