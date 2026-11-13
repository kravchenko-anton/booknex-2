declare const CreateBookDto_base: new () => {
    slug: string;
    description: string;
    title: string;
    picture: string;
    rating: number;
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    ebook: {
        id: string;
        title: string;
        chapters: {
            text: string;
            id: string;
            name: string;
        }[];
    }[];
    keyPoints: string;
    authorId: string;
};
export declare class CreateBookDto extends CreateBookDto_base {
}
declare const ShortBook_base: new () => {
    id: string;
    slug: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
};
export declare class ShortBook extends ShortBook_base {
}
declare const UpdateBookDto_base: new () => {
    authorId: string;
    description?: string | undefined;
    title?: string | undefined;
    picture?: string | undefined;
    rating?: number | undefined;
    isPublic?: boolean | undefined;
    genres?: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[] | undefined;
    recommendable?: boolean | undefined;
    ebook?: {
        id: string;
        title: string;
        chapters: {
            text: string;
            id: string;
            name: string;
        }[];
    }[] | undefined;
};
export declare class UpdateBookDto extends UpdateBookDto_base {
}
declare const Book_base: new () => {
    id: string;
    slug: string;
    description: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
};
export declare class Book extends Book_base {
}
declare const FullBook_base: new () => {
    id: string;
    slug: string;
    statistics: {
        endDate: Date;
        progressDelta: number;
        pagesRead: number;
        readingTimeMs: number;
    }[];
    description: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
    recommendable: boolean;
    ebook: string;
    _count: {
        finishedBy: number;
        readingBy: number;
        savedBy: number;
    };
};
export declare class FullBook extends FullBook_base {
}
declare const CatalogOutput_base: new () => {
    data: {
        id: string;
        slug: string;
        description: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
        readingTime: number;
        chapters: number;
        isPublic: boolean;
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
export declare class CatalogOutput extends CatalogOutput_base {
}
declare const InfoBySlug_base: new () => {
    id: string;
    slug: string;
    description: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
    readingTime: number;
    chapters: number;
    isPublic: boolean;
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    fromSameAuthor: {
        id: string;
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
};
export declare class InfoBySlug extends InfoBySlug_base {
}
export {};
