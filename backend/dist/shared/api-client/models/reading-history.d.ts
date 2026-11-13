export interface ReadingHistory {
    'clientSessionId': string;
    'startDate': string;
    'endDate': string;
    'startProgress': number;
    'endProgress': number;
    'progressDelta': number;
    'readingTimeMs': number;
    'scrollPosition': number;
    'bookId': string;
}
