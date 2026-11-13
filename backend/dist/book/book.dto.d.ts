declare const CreateBookDto_base: new () => {
    description: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    ebook: string;
    keyPoints: string;
    authorId: string;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
};
export declare class CreateBookDto extends CreateBookDto_base {
}
declare const ShortBook_base: new () => {
    id: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    author: {
        name: string;
        id: string;
    };
};
export declare class ShortBook extends ShortBook_base {
}
declare const UpdateBookDto_base: new () => {
    authorId: string;
    description?: string | undefined;
    picture?: string | undefined;
    rating?: number | undefined;
    title?: string | undefined;
    recommendable?: boolean | undefined;
    ebook?: string | undefined;
    readingTime?: number | undefined;
    chapters?: number | undefined;
    pagesCount?: number | undefined;
    isPublic?: boolean | undefined;
    genres?: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[] | undefined;
};
export declare class UpdateBookDto extends UpdateBookDto_base {
}
declare const Book_base: new () => {
    description: string;
    id: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    author: {
        name: string;
        id: string;
    };
};
export declare class Book extends Book_base {
}
declare const FullBook_base: new () => {
    description: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    picture: string;
    _count: {
        finishedBy: number;
        savedBy: number;
        readingBy: number;
    };
    rating: number;
    title: string;
    slug: string;
    recommendable: boolean;
    ebook: string;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    author: {
        name: string;
        id: string;
    };
    statistics: {
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
        pagesRead: number;
    }[];
};
export declare class FullBook extends FullBook_base {
}
declare const CatalogOutput_base: new () => {
    data: {
        description: string;
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        readingTime: number;
        chapters: number;
        isPublic: boolean;
        genres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        author: {
            name: string;
            id: string;
        };
    }[];
    canLoadMore: boolean;
    totalPages: number;
};
export declare class CatalogOutput extends CatalogOutput_base {
}
declare const InfoBySlug_base: new () => {
    description: string;
    id: string;
    picture: string;
    rating: number;
    title: string;
    slug: string;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    author: {
        name: string;
        id: string;
    };
    fromSameAuthor: {
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }[];
};
export declare class InfoBySlug extends InfoBySlug_base {
}
declare const UploadEpubOutput_base: new () => {
    title: string;
    slug: string;
};
export declare class UploadEpubOutput extends UploadEpubOutput_base {
}
export {};
