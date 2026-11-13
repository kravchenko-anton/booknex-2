import { FullBookCount } from './full-book-count.js';
import { FullBookStatisticsInner } from './full-book-statistics-inner.js';
import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
import { UserLibraryOutputReadingBooksInnerAuthor } from './user-library-output-reading-books-inner-author.js';
export interface FullBook {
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
    'createdAt': string;
    'updatedAt': string;
    'recommendable': boolean;
    'ebook': string;
    '_count': FullBookCount;
    'statistics': Array<FullBookStatisticsInner>;
}
