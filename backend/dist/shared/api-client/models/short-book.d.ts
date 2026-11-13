import { UserLibraryOutputReadingBooksInnerAuthor } from './user-library-output-reading-books-inner-author.js';
export interface ShortBook {
    'id': string;
    'title': string;
    'picture': string;
    'author': UserLibraryOutputReadingBooksInnerAuthor;
    'rating': number;
}
