import { StoredEBookChaptersInner } from './stored-ebook-chapters-inner.js';
export interface StoredEBook {
    'chapters': Array<StoredEBookChaptersInner>;
    'id': string;
    'title': string;
}
