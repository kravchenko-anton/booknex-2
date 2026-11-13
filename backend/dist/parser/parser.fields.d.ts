export declare const parserCatalogFields: ({ page, perPage, searchTerm }: {
    page: number;
    perPage: number;
    searchTerm: string;
}) => {
    readonly where?: {
        OR: ({
            author: {
                contains: string;
                mode: "insensitive";
            };
            title?: undefined;
        } | {
            title: {
                contains: string;
                mode: "insensitive";
            };
            author?: undefined;
        })[];
        id?: undefined;
    } | {
        id: string;
        OR?: undefined;
    } | undefined;
    readonly skip?: number | undefined;
    readonly take: number;
    readonly select: {
        title: true;
        id: true;
        rating: true;
        description: true;
        author: true;
        genres: true;
        picture: true;
    };
};
export declare const bookTemplateByIdFields: (id: string) => {
    where: {
        id: string;
    };
    select: {
        title: true;
        id: true;
        rating: true;
        description: true;
        author: true;
        picture: true;
        genres: true;
    };
};
