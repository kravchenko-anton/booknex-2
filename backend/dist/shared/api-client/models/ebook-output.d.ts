import { EbookOutputChaptersInner } from './ebook-output-chapters-inner.js';
export interface EbookOutput {
    'ebook': string;
    'file': string;
    'chapters': Array<EbookOutputChaptersInner>;
    'title': string;
    'picture': string;
}
