import { UserCatalogOutputDataInnerSelectedGenresInner } from './user-catalog-output-data-inner-selected-genres-inner.js';
import { UserLibraryOutputFinishedBooksInner } from './user-library-output-finished-books-inner.js';
export interface FeaturedOutput {
    'picksOfWeek': Array<UserLibraryOutputFinishedBooksInner>;
    'genres': Array<UserCatalogOutputDataInnerSelectedGenresInner>;
    'bestSellingBooks': Array<UserLibraryOutputFinishedBooksInner>;
    'newReleases': Array<UserLibraryOutputFinishedBooksInner>;
    'booksBySelectedGenres': Array<{
        genre: UserCatalogOutputDataInnerSelectedGenresInner;
        books: Array<UserLibraryOutputFinishedBooksInner>;
    }>;
}
