import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
import { UserLibraryOutputReadingBooksInnerAuthor } from './user-library-output-reading-books-inner-author.js';
export interface CatalogOutputDataInner {
    'description': string;
    'readingTime': number;
    'chapters': number;
    'rating': number;
    'isPublic': boolean;
    'genres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
    'id': string;
    'title': string;
    'picture': string;
    'author': UserLibraryOutputReadingBooksInnerAuthor;
}
