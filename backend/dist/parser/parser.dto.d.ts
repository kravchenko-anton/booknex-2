declare const BookTemplate_base: new () => {
    id: string;
    description: string;
    title: string;
    picture: string;
    author: string;
    rating: number;
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
};
export declare class BookTemplate extends BookTemplate_base {
}
declare const ParserDto_base: new () => {
    url: string;
    page: number;
};
export declare class ParserDto extends ParserDto_base {
}
declare const UnfoldOutput_base: new () => {
    chapters: {
        text: string;
        id: string;
        name: string;
    }[];
    images: {
        data: string;
        id: string;
        href: string;
        mimeType: string;
    }[];
};
export declare class UnfoldOutput extends UnfoldOutput_base {
}
declare const BookTemplateCatalogOutput_base: new () => {
    data: {
        id: string;
        description: string;
        title: string;
        picture: string;
        author: string;
        rating: number;
        genres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
    }[];
    canLoadMore: boolean;
    totalPages: number;
};
export declare class BookTemplateCatalogOutput extends BookTemplateCatalogOutput_base {
}
export {};
