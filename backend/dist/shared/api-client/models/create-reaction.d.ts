export interface CreateReaction {
    'bookId': string;
    'type': string;
    'description'?: string;
    'text': string;
    'xpath': string;
    'startOffset': number;
    'endOffset': number;
}
