import { FullBookReviewInnerUser } from './full-book-review-inner-user.js';
export interface FullBookReviewInner {
    'user': FullBookReviewInnerUser;
    'tags': Array<string>;
    'text'?: string | null;
    'rating': number;
}
