import { CreateBookDtoEbookInner } from './create-book-dto-ebook-inner.js';
import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
export interface CreateBookDto {
    'title': string;
    'slug': string;
    'authorId': string;
    'description': string;
    'ebook': Array<CreateBookDtoEbookInner>;
    'rating': number;
    'picture': string;
    'keyPoints': string;
    'genres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
}
