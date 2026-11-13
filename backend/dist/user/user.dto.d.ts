declare const User_base: new () => {
    email: string;
    id: string;
    createdAt: Date;
    picture: string;
    fullName: string;
    location: string;
    socialId?: string | null | undefined;
};
export declare class User extends User_base {
}
declare const ReadingHistory_base: new () => {
    bookId: string;
    clientSessionId: string;
    startDate: Date;
    endDate: Date;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
};
export declare class ReadingHistory extends ReadingHistory_base {
}
declare const UserStatistics_base: new () => {
    goalMinutes: number;
    progressByCurrentWeek: {
        day: string;
        readingTimeMs: number;
        isCurrentDay: boolean;
        dayProgress: number;
    }[];
    pepTalk: string;
    userSteak: number;
};
export declare class UserStatistics extends UserStatistics_base {
}
declare const UserCatalogOutput_base: new () => {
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
};
export declare class UserCatalogOutput extends UserCatalogOutput_base {
}
declare const UserLibraryOutput_base: new () => {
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
};
export declare class UserLibraryOutput extends UserLibraryOutput_base {
}
export {};
