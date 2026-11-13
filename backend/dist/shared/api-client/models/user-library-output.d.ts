import { UserLibraryOutputFinishedBooksInner } from './user-library-output-finished-books-inner.js';
import { UserLibraryOutputReadingBooksInner } from './user-library-output-reading-books-inner.js';
export interface UserLibraryOutput {
    'readingBooks': Array<UserLibraryOutputReadingBooksInner>;
    'finishedBooks': Array<UserLibraryOutputFinishedBooksInner>;
    'savedBooks': Array<UserLibraryOutputFinishedBooksInner>;
}
