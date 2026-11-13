import { CatalogOutputDataInner } from './catalog-output-data-inner.js';
export interface CatalogOutput {
    'data': Array<CatalogOutputDataInner>;
    'canLoadMore': boolean;
    'totalPages': number;
}
