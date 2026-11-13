export const returnBookObject = {
    id: true,
    title: true,
    picture: true,
    author: {
        select: {
            id: true,
            name: true
        }
    },
    rating: true
};
//# sourceMappingURL=return.book.object.js.map