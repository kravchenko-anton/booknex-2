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
    email: string;
    id: string;
    createdAt: Date;
    picture: string;
    fullName: string;
    location: string;
    socialId?: string | null | undefined;
}, {
    email: string;
    id: string;
    createdAt: Date;
    picture: string;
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
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }, {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }>, "many">;
    statistics: z.ZodArray<z.ZodObject<{
        endDate: z.ZodDate;
        progressDelta: z.ZodNumber;
        readingTimeMs: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
    }, {
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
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
    email: string;
    id: string;
    createdAt: Date;
    picture: string;
    fullName: string;
    location: string;
    selectedGenres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    _count: {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    };
    statistics: {
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
    }[];
    socialId?: string | null | undefined;
}, {
    email: string;
    id: string;
    createdAt: Date;
    picture: string;
    fullName: string;
    location: string;
    selectedGenres: {
        name: string;
        id: string;
        icon: string;
        emoji: string;
    }[];
    _count: {
        savedBooks: number;
        finishedBooks: number;
        readingBooks: number;
    };
    statistics: {
        endDate: Date;
        readingTimeMs: number;
        progressDelta: number;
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
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }, {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }>, "many">;
        statistics: z.ZodArray<z.ZodObject<{
            endDate: z.ZodDate;
            progressDelta: z.ZodNumber;
            readingTimeMs: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
        }, {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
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
        email: string;
        id: string;
        createdAt: Date;
        picture: string;
        fullName: string;
        location: string;
        selectedGenres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        statistics: {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
        }[];
        socialId?: string | null | undefined;
    }, {
        email: string;
        id: string;
        createdAt: Date;
        picture: string;
        fullName: string;
        location: string;
        selectedGenres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        statistics: {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
        }[];
        socialId?: string | null | undefined;
    }>, "many">;
} & {
    canLoadMore: z.ZodBoolean;
    totalPages: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    data: {
        email: string;
        id: string;
        createdAt: Date;
        picture: string;
        fullName: string;
        location: string;
        selectedGenres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        statistics: {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
        }[];
        socialId?: string | null | undefined;
    }[];
    canLoadMore: boolean;
    totalPages: number;
}, {
    data: {
        email: string;
        id: string;
        createdAt: Date;
        picture: string;
        fullName: string;
        location: string;
        selectedGenres: {
            name: string;
            id: string;
            icon: string;
            emoji: string;
        }[];
        _count: {
            savedBooks: number;
            finishedBooks: number;
            readingBooks: number;
        };
        statistics: {
            endDate: Date;
            readingTimeMs: number;
            progressDelta: number;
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
            name: string;
            id: string;
        }, {
            name: string;
            id: string;
        }>;
        rating: z.ZodNumber;
    } & {
        readingHistory: z.ZodNullable<z.ZodObject<{
            progress: z.ZodNumber;
            scrollPosition: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            scrollPosition: number;
            progress: number;
        }, {
            scrollPosition: number;
            progress: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        picture: string;
        readingHistory: {
            scrollPosition: number;
            progress: number;
        } | null;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }, {
        id: string;
        picture: string;
        readingHistory: {
            scrollPosition: number;
            progress: number;
        } | null;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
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
            name: string;
            id: string;
        }, {
            name: string;
            id: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }, {
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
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
            name: string;
            id: string;
        }, {
            name: string;
            id: string;
        }>;
        rating: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }, {
        id: string;
        picture: string;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    savedBooks: {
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
    finishedBooks: {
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
    readingBooks: {
        id: string;
        picture: string;
        readingHistory: {
            scrollPosition: number;
            progress: number;
        } | null;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }[];
}, {
    savedBooks: {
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
    finishedBooks: {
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
    readingBooks: {
        id: string;
        picture: string;
        readingHistory: {
            scrollPosition: number;
            progress: number;
        } | null;
        rating: number;
        title: string;
        slug: string;
        author: {
            name: string;
            id: string;
        };
    }[];
}>;
export declare const HistorySchema: z.ZodObject<{
    clientSessionId: z.ZodString;
    startDate: z.ZodDate;
    endDate: z.ZodDate;
    startProgress: z.ZodNumber;
    endProgress: z.ZodNumber;
    progressDelta: z.ZodNumber;
    readingTimeMs: z.ZodNumber;
    scrollPosition: z.ZodNumber;
    bookId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    bookId: string;
    clientSessionId: string;
    startDate: Date;
    endDate: Date;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
}, {
    bookId: string;
    clientSessionId: string;
    startDate: Date;
    endDate: Date;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
}>;
export declare const UserStatisticsSchema: z.ZodObject<{
    progressByCurrentWeek: z.ZodArray<z.ZodObject<{
        day: z.ZodString;
        isCurrentDay: z.ZodBoolean;
        readingTimeMs: z.ZodNumber;
        dayProgress: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        day: string;
        readingTimeMs: number;
        isCurrentDay: boolean;
        dayProgress: number;
    }, {
        day: string;
        readingTimeMs: number;
        isCurrentDay: boolean;
        dayProgress: number;
    }>, "many">;
    pepTalk: z.ZodString;
    goalMinutes: z.ZodNumber;
    userSteak: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    goalMinutes: number;
    progressByCurrentWeek: {
        day: string;
        readingTimeMs: number;
        isCurrentDay: boolean;
        dayProgress: number;
    }[];
    pepTalk: string;
    userSteak: number;
}, {
    goalMinutes: number;
    progressByCurrentWeek: {
        day: string;
        readingTimeMs: number;
        isCurrentDay: boolean;
        dayProgress: number;
    }[];
    pepTalk: string;
    userSteak: number;
}>;
