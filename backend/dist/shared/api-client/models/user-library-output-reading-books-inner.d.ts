import { UserLibraryOutputReadingBooksInnerAuthor } from './user-library-output-reading-books-inner-author.js';
import { UserLibraryOutputReadingBooksInnerReadingHistory } from './user-library-output-reading-books-inner-reading-history.js';
export interface UserLibraryOutputReadingBooksInner {
    'id': string;
    'title': string;
    'picture': string;
    'author': UserLibraryOutputReadingBooksInnerAuthor;
    'rating': number;
    'readingHistory': UserLibraryOutputReadingBooksInnerReadingHistory | null;
}
