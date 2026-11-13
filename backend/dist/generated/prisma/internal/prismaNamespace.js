import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Genre: 'Genre',
    Author: 'Author',
    Book: 'Book',
    BookSeries: 'BookSeries',
    Collection: 'Collection',
    Reaction: 'Reaction',
    BookTemplate: 'BookTemplate',
    User: 'User',
    ReadingHistory: 'ReadingHistory',
    Impression: 'Impression'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const GenreScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    name: 'name',
    icon: 'icon',
    emoji: 'emoji'
};
export const AuthorScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    name: 'name',
    description: 'description',
    picture: 'picture'
};
export const BookScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    title: 'title',
    slug: 'slug',
    description: 'description',
    recommendable: 'recommendable',
    picture: 'picture',
    ebook: 'ebook',
    readingTime: 'readingTime',
    chapters: 'chapters',
    pagesCount: 'pagesCount',
    rating: 'rating',
    isPublic: 'isPublic',
    mainGenreId: 'mainGenreId',
    keyPoints: 'keyPoints',
    authorId: 'authorId',
    ownerId: 'ownerId',
    bookSeriesId: 'bookSeriesId'
};
export const BookSeriesScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    title: 'title',
    description: 'description'
};
export const CollectionScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    title: 'title',
    description: 'description',
    banner: 'banner'
};
export const ReactionScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    type: 'type',
    description: 'description',
    text: 'text',
    xpath: 'xpath',
    startOffset: 'startOffset',
    endOffset: 'endOffset',
    userId: 'userId',
    bookId: 'bookId'
};
export const BookTemplateScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    title: 'title',
    author: 'author',
    description: 'description',
    picture: 'picture',
    rating: 'rating'
};
export const UserScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    email: 'email',
    goalMinutes: 'goalMinutes',
    socialId: 'socialId',
    password: 'password',
    authType: 'authType',
    picture: 'picture',
    fullName: 'fullName',
    location: 'location',
    role: 'role'
};
export const ReadingHistoryScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    clientSessionId: 'clientSessionId',
    startDate: 'startDate',
    endDate: 'endDate',
    readingTimeMs: 'readingTimeMs',
    scrollPosition: 'scrollPosition',
    startProgress: 'startProgress',
    endProgress: 'endProgress',
    progressDelta: 'progressDelta',
    bookId: 'bookId',
    userId: 'userId'
};
export const ImpressionScalarFieldEnum = {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    rating: 'rating',
    tags: 'tags',
    comment: 'comment',
    userId: 'userId',
    bookId: 'bookId'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map