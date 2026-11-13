import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
export interface ParserEntityBookTemplate {
    'slug': string;
    'title': string;
    'author': string;
    'description': string;
    'picture': string;
    'rating': number;
    'genres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
}
