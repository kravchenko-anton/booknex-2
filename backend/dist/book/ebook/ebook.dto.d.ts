declare const ChapterType_base: new () => {
    text: string;
    id: string;
    name: string;
    readingTime: number;
    romanNumber: string;
};
export declare class ChapterType extends ChapterType_base {
}
declare const StoredEBook_base: new () => {
    id: string;
    title: string;
    chapters: {
        text: string;
        id: string;
        name: string;
        readingTime: number;
        romanNumber: string;
    }[];
};
export declare class StoredEBook extends StoredEBook_base {
}
declare const BaseChapter_base: new () => {
    text: string;
    id: string;
    name: string;
};
export declare class BaseChapter extends BaseChapter_base {
}
declare const EbookOutput_base: new () => {
    file: string;
    title: string;
    picture: string;
    chapters: {
        title: string;
        children: {
            link: string;
            name: string;
        }[];
    }[];
};
export declare class EbookOutput extends EbookOutput_base {
}
export {};
