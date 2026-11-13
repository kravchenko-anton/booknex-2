import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
export interface CreateBookDto {
    'title': string;
    'slug': string;
    'authorId': string;
    'description': string;
    'ebook': string;
    'readingTime'?: number;
    'pagesCount'?: number;
    'chapters'?: number;
    'rating': number;
    'picture': string;
    'keyPoints': string;
    'genres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
}
