declare const BookTemplate_base: new () => {
    description: string;
    id: string;
    picture: string;
    rating: number;
    title: string;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    author: string;
};
export declare class BookTemplate extends BookTemplate_base {
}
declare const ParserDto_base: new () => {
    page: number;
    url: string;
};
export declare class ParserDto extends ParserDto_base {
}
declare const UnfoldOutput_base: new () => {
    chapters: {
        name: string;
        id: string;
        text: string;
    }[];
    images: {
        id: string;
        data: string;
        href: string;
        mimeType: string;
    }[];
    metadata?: {
        description?: string | undefined;
        title?: string | undefined;
        cover?: string | undefined;
        creator?: string | undefined;
    } | undefined;
};
export declare class UnfoldOutput extends UnfoldOutput_base {
}
declare const BookTemplateCatalogOutput_base: new () => {
    data: {
        description: string;
        id: string;
        picture: string;
        rating: number;
        title: string;
        genres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        author: string;
    }[];
    canLoadMore: boolean;
    totalPages: number;
};
export declare class BookTemplateCatalogOutput extends BookTemplateCatalogOutput_base {
}
export {};
