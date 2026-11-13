declare const FindOneGenreOutput_base: new () => {
    id: string;
    name: string;
    icon: string;
    emoji: string;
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
};
export declare class FindOneGenreOutput extends FindOneGenreOutput_base {
}
declare const ShortGenre_base: new () => {
    id: string;
    name: string;
    icon: string;
    emoji: string;
};
export declare class ShortGenre extends ShortGenre_base {
}
export {};
