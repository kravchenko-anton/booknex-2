import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly Genre: "Genre";
    readonly Author: "Author";
    readonly Book: "Book";
    readonly BookSeries: "BookSeries";
    readonly Collection: "Collection";
    readonly Reaction: "Reaction";
    readonly BookTemplate: "BookTemplate";
    readonly User: "User";
    readonly ReadingHistory: "ReadingHistory";
    readonly Impression: "Impression";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const GenreScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly name: "name";
    readonly icon: "icon";
    readonly emoji: "emoji";
};
export type GenreScalarFieldEnum = (typeof GenreScalarFieldEnum)[keyof typeof GenreScalarFieldEnum];
export declare const AuthorScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly name: "name";
    readonly description: "description";
    readonly picture: "picture";
};
export type AuthorScalarFieldEnum = (typeof AuthorScalarFieldEnum)[keyof typeof AuthorScalarFieldEnum];
export declare const BookScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly title: "title";
    readonly slug: "slug";
    readonly description: "description";
    readonly recommendable: "recommendable";
    readonly picture: "picture";
    readonly ebook: "ebook";
    readonly readingTime: "readingTime";
    readonly chapters: "chapters";
    readonly pagesCount: "pagesCount";
    readonly rating: "rating";
    readonly isPublic: "isPublic";
    readonly mainGenreId: "mainGenreId";
    readonly keyPoints: "keyPoints";
    readonly authorId: "authorId";
    readonly bookSeriesId: "bookSeriesId";
};
export type BookScalarFieldEnum = (typeof BookScalarFieldEnum)[keyof typeof BookScalarFieldEnum];
export declare const BookSeriesScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly title: "title";
    readonly description: "description";
};
export type BookSeriesScalarFieldEnum = (typeof BookSeriesScalarFieldEnum)[keyof typeof BookSeriesScalarFieldEnum];
export declare const CollectionScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly title: "title";
    readonly description: "description";
    readonly banner: "banner";
};
export type CollectionScalarFieldEnum = (typeof CollectionScalarFieldEnum)[keyof typeof CollectionScalarFieldEnum];
export declare const ReactionScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly type: "type";
    readonly description: "description";
    readonly text: "text";
    readonly xpath: "xpath";
    readonly startOffset: "startOffset";
    readonly endOffset: "endOffset";
    readonly userId: "userId";
    readonly bookId: "bookId";
};
export type ReactionScalarFieldEnum = (typeof ReactionScalarFieldEnum)[keyof typeof ReactionScalarFieldEnum];
export declare const BookTemplateScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly title: "title";
    readonly author: "author";
    readonly description: "description";
    readonly picture: "picture";
    readonly rating: "rating";
};
export type BookTemplateScalarFieldEnum = (typeof BookTemplateScalarFieldEnum)[keyof typeof BookTemplateScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly email: "email";
    readonly goalMinutes: "goalMinutes";
    readonly socialId: "socialId";
    readonly password: "password";
    readonly authType: "authType";
    readonly picture: "picture";
    readonly fullName: "fullName";
    readonly location: "location";
    readonly role: "role";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const ReadingHistoryScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly readingTimeMs: "readingTimeMs";
    readonly scrollPosition: "scrollPosition";
    readonly startProgress: "startProgress";
    readonly endProgress: "endProgress";
    readonly progressDelta: "progressDelta";
    readonly bookId: "bookId";
    readonly userId: "userId";
};
export type ReadingHistoryScalarFieldEnum = (typeof ReadingHistoryScalarFieldEnum)[keyof typeof ReadingHistoryScalarFieldEnum];
export declare const ImpressionScalarFieldEnum: {
    readonly id: "id";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly rating: "rating";
    readonly tags: "tags";
    readonly comment: "comment";
    readonly userId: "userId";
    readonly bookId: "bookId";
};
export type ImpressionScalarFieldEnum = (typeof ImpressionScalarFieldEnum)[keyof typeof ImpressionScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
