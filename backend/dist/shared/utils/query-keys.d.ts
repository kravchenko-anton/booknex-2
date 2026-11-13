export declare const QueryKeys: {
    library: string[];
    userStatistics: string[];
    featured: string[];
    recommendationGenres: string[];
    searchByTerm: (searchTerm: string) => string[];
    reaction: {
        list: string[];
        bySlug: (slug: string) => string[];
    };
    book: {
        picksOfTheWeek: string[];
        key: string[];
        infoBySlug: (slug: string) => string[];
        adminInfoBySlug: (slug: string) => string[];
        isSaved: (slug: string) => string[];
        overview: {
            key: string[];
            bySlug: (slug: string) => string[];
        };
        updateInfo: {
            key: string[];
            bySlug: (slug: string) => string[];
        };
        catalog: {
            key: string[];
            action: (searchTerm: string, page: number) => (string | number)[];
        };
    };
    genres: {
        key: string[];
        bySlug: (slug: string) => string[];
    };
    ebook: {
        key: string[];
        bySlug: (slug: string) => string[];
        storedEbookBySlug: (slug: string) => string[];
    };
    bookTemplate: {
        key: string[];
        bySlug: (slug: string) => string[];
        catalog: {
            key: string[];
            action: (searchTerm: string, page: number) => (string | number)[];
        };
    };
    users: {
        catalog: {
            key: string[];
            action: (searchTerm: string, page: number) => (string | number)[];
        };
    };
};
export declare const MutationKeys: {
    book: {
        update: string[];
        startReadingBySlug: (slug: string) => string[];
        toggleSaveBySlug: string[];
        finishReading: string[];
        removeFromLibrary: string[];
        removeBook: string[];
        createBook: string[];
    };
    review: {
        sendReview: string[];
    };
    bookTemplate: {
        unfold: string[];
        parse: string[];
        deleteTemplate: string[];
    };
    recommendation: {
        update: string[];
    };
    user: {
        remove: string[];
        adjustGoal: string[];
        syncHistory: string[];
    };
    storage: {
        uploadFile: string[];
    };
    reaction: {
        create: string[];
        update: string[];
        remove: string[];
    };
};
