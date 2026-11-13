import { z } from 'zod';
export declare const ShortBookSchema: z.ZodObject<{
    id: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    picture: z.ZodString;
    author: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
    }, {
        id: string;
        name: string;
    }>;
    rating: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    id: string;
    slug: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
}, {
    id: string;
    slug: string;
    title: string;
    picture: string;
    author: {
        id: string;
        name: string;
    };
    rating: number;
}>;
export declare const BookSchema: z.ZodObject<{
    description: z.ZodString;
    readingTime: z.ZodNumber;
    chapters: z.ZodNumber;
    isPublic: z.ZodBoolean;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        icon: z.ZodString;
        emoji: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }>, "many">;
} & {
    id: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    picture: z.ZodString;
    author: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
    }, {
        id: string;
        name: string;
    }>;
    rating: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
export declare const FullBookSchema: z.ZodObject<{
    description: z.ZodString;
    readingTime: z.ZodNumber;
    chapters: z.ZodNumber;
    isPublic: z.ZodBoolean;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        icon: z.ZodString;
        emoji: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }>, "many">;
} & {
    id: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    picture: z.ZodString;
    author: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
    }, {
        id: string;
        name: string;
    }>;
    rating: z.ZodNumber;
} & {
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
    recommendable: z.ZodBoolean;
    ebook: z.ZodString;
    _count: z.ZodObject<{
        finishedBy: z.ZodNumber;
        readingBy: z.ZodNumber;
        savedBy: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        finishedBy: number;
        readingBy: number;
        savedBy: number;
    }, {
        finishedBy: number;
        readingBy: number;
        savedBy: number;
    }>;
    statistics: z.ZodArray<z.ZodObject<{
        endDate: z.ZodDate;
        progressDelta: z.ZodNumber;
        pagesRead: z.ZodNumber;
        readingTimeMs: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        endDate: Date;
        progressDelta: number;
        pagesRead: number;
        readingTimeMs: number;
    }, {
        endDate: Date;
        progressDelta: number;
        pagesRead: number;
        readingTimeMs: number;
    }>, "many">;
}, "strict", z.ZodTypeAny, {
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
}, {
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
}>;
export declare const CatalogOutputSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        description: z.ZodString;
        readingTime: z.ZodNumber;
        chapters: z.ZodNumber;
        isPublic: z.ZodBoolean;
        genres: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            icon: z.ZodString;
            emoji: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }, {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }>, "many">;
    } & {
        id: z.ZodString;
        slug: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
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
    }, {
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
    }>, "many">;
} & {
    canLoadMore: z.ZodBoolean;
    totalPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
export declare const infoBySlugSchema: z.ZodObject<{
    description: z.ZodString;
    readingTime: z.ZodNumber;
    chapters: z.ZodNumber;
    isPublic: z.ZodBoolean;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        icon: z.ZodString;
        emoji: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }, {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }>, "many">;
} & {
    id: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    picture: z.ZodString;
    author: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
    }, {
        id: string;
        name: string;
    }>;
    rating: z.ZodNumber;
} & {
    fromSameAuthor: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        slug: z.ZodString;
        title: z.ZodString;
        picture: z.ZodString;
        author: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
        }, {
            id: string;
            name: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }, {
        id: string;
        slug: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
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
}, {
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
}>;
