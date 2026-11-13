import { UserLibraryOutputFinishedBooksInner } from './user-library-output-finished-books-inner.js';
export interface FindOneGenreOutput {
    'books': Array<UserLibraryOutputFinishedBooksInner>;
    'id': string;
    'name': string;
    'icon': string;
    'emoji': string;
}
