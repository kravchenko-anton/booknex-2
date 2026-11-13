import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
export interface UpdateBookDto {
    'title'?: string;
    'authorId': string;
    'description'?: string;
    'ebook'?: string;
    'readingTime'?: number;
    'pagesCount'?: number;
    'chapters'?: number;
    'isPublic'?: boolean;
    'recommendable'?: boolean;
    'rating'?: number;
    'picture'?: string;
    'genres'?: Array<UserCatalogOutputDataInnerSelectedGenresInner>;
}
