import { UserCatalogOutputDataInner } from './user-catalog-output-data-inner.js';
export interface UserCatalogOutput {
    'data': Array<UserCatalogOutputDataInner>;
    'canLoadMore': boolean;
    'totalPages': number;
}
