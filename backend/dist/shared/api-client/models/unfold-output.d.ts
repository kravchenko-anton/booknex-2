import { CreateBookDtoEbookInnerChaptersInner } from './create-book-dto-ebook-inner-chapters-inner.js';
import { UnfoldOutputImagesInner } from './unfold-output-images-inner.js';
export interface UnfoldOutput {
    'chapters': Array<CreateBookDtoEbookInnerChaptersInner>;
    'images': Array<UnfoldOutputImagesInner>;
}
