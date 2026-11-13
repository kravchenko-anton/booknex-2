declare const ChapterType_base: new () => {
    name: string;
    id: string;
    text: string;
    readingTime: number;
    romanNumber: string;
};
export declare class ChapterType extends ChapterType_base {
}
declare const StoredEBook_base: new () => {
    id: string;
    title: string;
    chapters: {
        name: string;
        id: string;
        text: string;
        readingTime: number;
        romanNumber: string;
    }[];
};
export declare class StoredEBook extends StoredEBook_base {
}
declare const BaseChapter_base: new () => {
    name: string;
    id: string;
    text: string;
};
export declare class BaseChapter extends BaseChapter_base {
}
declare const EbookOutput_base: new () => {
    picture: string;
    title: string;
    ebook: string;
    chapters: {
        title: string;
        children: {
            name: string;
            link: string;
        }[];
    }[];
    file: string;
};
export declare class EbookOutput extends EbookOutput_base {
}
export {};
