declare const CreateReaction_base: new () => {
    type: string;
    text: string;
    bookId: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    description?: string | undefined;
};
export declare class CreateReaction extends CreateReaction_base {
}
declare const UpdateReaction_base: new () => {
    type?: string | undefined;
    text?: string | undefined;
    id?: string | undefined;
    description?: string | undefined;
    xpath?: string | undefined;
    startOffset?: number | undefined;
    endOffset?: number | undefined;
};
export declare class UpdateReaction extends UpdateReaction_base {
}
declare const ReactionListOutput_base: new () => {
    slug: string;
    title: string;
    picture: string;
    author: string;
    count: number;
};
export declare class ReactionListOutput extends ReactionListOutput_base {
}
declare const ReactionByBookOutput_base: new () => {
    type: string;
    text: string;
    id: string;
    createdAt: Date;
    xpath: string;
    startOffset: number;
    endOffset: number;
};
export declare class ReactionByBookOutput extends ReactionByBookOutput_base {
}
export {};
