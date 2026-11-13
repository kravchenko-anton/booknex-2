declare const FeaturedOutput_base: new () => {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    bestSellingBooks: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    newReleases: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[];
    booksBySelectedGenres: {
        id: string;
        title: string;
        picture: string;
        author: {
            id: string;
            name: string;
        };
        rating: number;
    }[][];
};
export declare class FeaturedOutput extends FeaturedOutput_base {
}
export {};
