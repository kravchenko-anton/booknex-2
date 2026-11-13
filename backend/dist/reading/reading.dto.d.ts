declare const GptExplain_base: new () => {
    selectedText: string;
    context: string;
    bookTitle: string;
};
export declare class GptExplain extends GptExplain_base {
}
declare const TranslateText_base: new () => {
    text: string;
    context: string;
    targetLang: string;
};
export declare class TranslateText extends TranslateText_base {
}
export {};
