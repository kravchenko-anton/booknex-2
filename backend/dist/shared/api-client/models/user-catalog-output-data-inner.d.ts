import { UserCatalogOutputDataInnerCount } from './user-catalog-output-data-inner-count.js';
import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
import { UserCatalogOutputDataInnerStatisticsInner } from './user-catalog-output-data-inner-statistics-inner.js';
export interface UserCatalogOutputDataInner {
    'id': string;
    'email': string;
    'selectedGenres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
    'statistics': Array<UserCatalogOutputDataInnerStatisticsInner>;
    '_count': UserCatalogOutputDataInnerCount;
    'createdAt': string;
    'socialId'?: string | null;
    'picture': string;
    'fullName': string;
    'location': string;
}
