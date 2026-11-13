declare const User_base: new () => {
    id: string;
    picture: string;
    createdAt: Date;
    email: string;
    fullName: string;
    location: string;
    socialId?: string | null | undefined;
};
export declare class User extends User_base {
}
declare const ReadingHistory_base: new () => {
    endDate: Date;
    progressDelta: number;
    readingTimeMs: number;
    scrollPosition: number;
    startDate: Date;
    startProgress: number;
    endProgress: number;
    bookId: string;
};
export declare class ReadingHistory extends ReadingHistory_base {
}
declare const UserStatistics_base: new () => {
    goalMinutes: number;
    progressByCurrentWeek: {
        dayProgress: number;
        readingTimeMs: number;
        day: string;
        isCurrentDay: boolean;
    }[];
    pepTalk: string;
    userSteak: number;
};
export declare class UserStatistics extends UserStatistics_base {
}
declare const UserCatalogOutput_base: new () => {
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
};
export declare class UserCatalogOutput extends UserCatalogOutput_base {
}
declare const UserLibraryOutput_base: new () => {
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
};
export declare class UserLibraryOutput extends UserLibraryOutput_base {
}
export {};
