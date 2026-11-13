import { BookTemplateCatalogOutputDataInner } from './book-template-catalog-output-data-inner.js';
export interface BookTemplateCatalogOutput {
    'data': Array<BookTemplateCatalogOutputDataInner>;
    'canLoadMore': boolean;
    'totalPages': number;
}
