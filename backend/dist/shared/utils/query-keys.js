export const QueryKeys = {
    library: ['user-library'],
    userStatistics: ['user-statisticds'],
    featured: ['featured'],
    recommendationGenres: ['recommendation-genres'],
    searchByTerm: (searchTerm) => ['search-by-term', searchTerm],
    reaction: {
        list: ['reactions'],
        bySlug: (slug) => ['reaction-by-slug', slug]
    },
    book: {
        picksOfTheWeek: ['picks-of-the-week'],
        key: ['book'],
        infoBySlug: (slug) => ['book', slug],
        adminInfoBySlug: (slug) => ['admin-info-by-slug', slug],
        isSaved: (slug) => ['is-saved-book', slug],
        overview: {
            key: ['book-overview'],
            bySlug: (slug) => ['book-overview', slug]
        },
        updateInfo: {
            key: ['book-update-info'],
            bySlug: (slug) => ['book-update-info', slug]
        },
        catalog: {
            key: ['books-catalog'],
            action: (searchTerm, page) => [
                'books-catalog',
                searchTerm,
                page
            ]
        }
    },
    genres: {
        key: ['genres'],
        bySlug: (slug) => ['genre', slug]
    },
    ebook: {
        key: ['ebook'],
        bySlug: (slug) => ['ebook', slug],
        storedEbookBySlug: (slug) => ['stored-ebook', slug]
    },
    bookTemplate: {
        key: ['book-template'],
        bySlug: (slug) => ['book-template', slug],
        catalog: {
            key: ['book-templates-catalog'],
            action: (searchTerm, page) => [
                'book-template-catalog',
                searchTerm,
                page
            ]
        }
    },
    users: {
        catalog: {
            key: ['users-catalog'],
            action: (searchTerm, page) => [
                'users-catalog',
                searchTerm,
                page
            ]
        }
    }
};
export const MutationKeys = {
    book: {
        update: ['update-book'],
        startReadingBySlug: (slug) => ['start-reading', slug],
        toggleSaveBySlug: ['toggle-save'],
        finishReading: ['finish-reading'],
        removeFromLibrary: ['remove-from-library'],
        removeBook: ['remove-book'],
        createBook: ['create-book']
    },
    review: {
        sendReview: ['send-impression']
    },
    bookTemplate: {
        unfold: ['unfold'],
        parse: ['parse-template'],
        deleteTemplate: ['delete-template']
    },
    recommendation: {
        update: ['update-recommendation']
    },
    user: {
        remove: ['remove-user'],
        adjustGoal: ['adjust-goal'],
        syncHistory: ['sync-history']
    },
    storage: {
        uploadFile: ['upload-file']
    },
    reaction: {
        create: ['create-reaction'],
        update: ['update-reaction'],
        remove: ['remove-reaction']
    }
};
//# sourceMappingURL=query-keys.js.map