import { z } from 'zod';
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    createdAt: z.ZodDate;
    email: z.ZodString;
    socialId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    picture: z.ZodString;
    fullName: z.ZodString;
    location: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    picture: string;
    createdAt: Date;
    email: string;
    fullName: string;
    location: string;
    socialId?: string | null | undefined;
}, {
    id: string;
    picture: string;
    createdAt: Date;
    email: string;
    fullName: string;
    location: string;
    socialId?: string | null | undefined;
}>;
export declare const CatalogUserOutputSchema: z.ZodObject<{
    selectedGenres: z.ZodArray<z.ZodObject<{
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
    statistics: z.ZodArray<z.ZodObject<{
        endDate: z.ZodDate;
        progressDelta: z.ZodNumber;
        readingTimeMs: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        endDate: Date;
        progressDelta: number;
        readingTimeMs: number;
    }, {
        endDate: Date;
        progressDelta: number;
        readingTimeMs: number;
    }>, "many">;
    _count: z.ZodObject<{
        savedBooks: z.ZodNumber;
        finishedBooks: z.ZodNumber;
        readingBooks: z.ZodNumber;
    }, "strict", z.ZodTypeAny, {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    }, {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    }>;
} & {
    id: z.ZodString;
    createdAt: z.ZodDate;
    email: z.ZodString;
    socialId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    picture: z.ZodString;
    fullName: z.ZodString;
    location: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    statistics: {
        endDate: Date;
        progressDelta: number;
        readingTimeMs: number;
    }[];
    picture: string;
    createdAt: Date;
    _count: {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    };
    email: string;
    fullName: string;
    location: string;
    selectedGenres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    socialId?: string | null | undefined;
}, {
    id: string;
    statistics: {
        endDate: Date;
        progressDelta: number;
        readingTimeMs: number;
    }[];
    picture: string;
    createdAt: Date;
    _count: {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    };
    email: string;
    fullName: string;
    location: string;
    selectedGenres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    socialId?: string | null | undefined;
}>;
export declare const UserCatalogOutputSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        selectedGenres: z.ZodArray<z.ZodObject<{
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
        statistics: z.ZodArray<z.ZodObject<{
            endDate: z.ZodDate;
            progressDelta: z.ZodNumber;
            readingTimeMs: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }, {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }>, "many">;
        _count: z.ZodObject<{
            savedBooks: z.ZodNumber;
            finishedBooks: z.ZodNumber;
            readingBooks: z.ZodNumber;
        }, "strict", z.ZodTypeAny, {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        }, {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        }>;
    } & {
        id: z.ZodString;
        createdAt: z.ZodDate;
        email: z.ZodString;
        socialId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        picture: z.ZodString;
        fullName: z.ZodString;
        location: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        statistics: {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }[];
        picture: string;
        createdAt: Date;
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        email: string;
        fullName: string;
        location: string;
        selectedGenres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
        socialId?: string | null | undefined;
    }, {
        id: string;
        statistics: {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }[];
        picture: string;
        createdAt: Date;
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        email: string;
        fullName: string;
        location: string;
        selectedGenres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
        socialId?: string | null | undefined;
    }>, "many">;
} & {
    canLoadMore: z.ZodBoolean;
    totalPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    data: {
        id: string;
        statistics: {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }[];
        picture: string;
        createdAt: Date;
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        email: string;
        fullName: string;
        location: string;
        selectedGenres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
        socialId?: string | null | undefined;
    }[];
    canLoadMore: boolean;
    totalPages: number;
}, {
    data: {
        id: string;
        statistics: {
            endDate: Date;
            progressDelta: number;
            readingTimeMs: number;
        }[];
        picture: string;
        createdAt: Date;
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        email: string;
        fullName: string;
        location: string;
        selectedGenres: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        }[];
        socialId?: string | null | undefined;
    }[];
    canLoadMore: boolean;
    totalPages: number;
}>;
export declare const UserLibraryOutputSchema: z.ZodObject<{
    readingBooks: z.ZodArray<z.ZodObject<{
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
        readingHistory: z.ZodNullable<z.ZodObject<{
            progress: z.ZodNumber;
            scrollPosition: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            progress: number;
            scrollPosition: number;
        }, {
            progress: number;
            scrollPosition: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        slug: string;
        readingHistory: {
            progress: number;
            scrollPosition: number;
        } | null;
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
        readingHistory: {
            progress: number;
            scrollPosition: number;
        } | null;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }>, "many">;
    finishedBooks: z.ZodArray<z.ZodObject<{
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
    savedBooks: z.ZodArray<z.ZodObject<{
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
    savedBooks: {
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
    finishedBooks: {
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
    readingBooks: {
        id: string;
        slug: string;
        readingHistory: {
            progress: number;
            scrollPosition: number;
        } | null;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
}, {
    savedBooks: {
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
    finishedBooks: {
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
    readingBooks: {
        id: string;
        slug: string;
        readingHistory: {
            progress: number;
            scrollPosition: number;
        } | null;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
}>;
export declare const HistorySchema: z.ZodObject<{
    startDate: z.ZodDate;
    endDate: z.ZodDate;
    startProgress: z.ZodNumber;
    endProgress: z.ZodNumber;
    progressDelta: z.ZodNumber;
    readingTimeMs: z.ZodNumber;
    scrollPosition: z.ZodNumber;
    bookId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    endDate: Date;
    progressDelta: number;
    readingTimeMs: number;
    scrollPosition: number;
    startDate: Date;
    startProgress: number;
    endProgress: number;
    bookId: string;
}, {
    endDate: Date;
    progressDelta: number;
    readingTimeMs: number;
    scrollPosition: number;
    startDate: Date;
    startProgress: number;
    endProgress: number;
    bookId: string;
}>;
export declare const UserStatisticsSchema: z.ZodObject<{
    progressByCurrentWeek: z.ZodArray<z.ZodObject<{
        day: z.ZodString;
        isCurrentDay: z.ZodBoolean;
        readingTimeMs: z.ZodNumber;
        dayProgress: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        dayProgress: number;
        readingTimeMs: number;
        day: string;
        isCurrentDay: boolean;
    }, {
        dayProgress: number;
        readingTimeMs: number;
        day: string;
        isCurrentDay: boolean;
    }>, "many">;
    pepTalk: z.ZodString;
    goalMinutes: z.ZodNumber;
    userSteak: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    goalMinutes: number;
    progressByCurrentWeek: {
        dayProgress: number;
        readingTimeMs: number;
        day: string;
        isCurrentDay: boolean;
    }[];
    pepTalk: string;
    userSteak: number;
}, {
    goalMinutes: number;
    progressByCurrentWeek: {
        dayProgress: number;
        readingTimeMs: number;
        day: string;
        isCurrentDay: boolean;
    }[];
    pepTalk: string;
    userSteak: number;
}>;
