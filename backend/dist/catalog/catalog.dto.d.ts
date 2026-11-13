declare const FeaturedOutput_base: new () => {
    genres: {
        id: string;
        name: string;
        icon: string;
        emoji: string;
    }[];
    picksOfWeek: {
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
    bestSellingBooks: {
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
    newReleases: {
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
    booksBySelectedGenres: {
        books: {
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
        genre: {
            id: string;
            name: string;
            icon: string;
            emoji: string;
        };
    }[];
};
export declare class FeaturedOutput extends FeaturedOutput_base {
}
export {};
