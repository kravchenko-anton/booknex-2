export declare const Role: {
    readonly user: "user";
    readonly admin: "admin";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const StorageFolderEnum: {
    readonly ebooks: "ebooks";
    readonly booksCovers: "booksCovers";
};
export type StorageFolderEnum = (typeof StorageFolderEnum)[keyof typeof StorageFolderEnum];
export declare const AuthType: {
    readonly email: "email";
    readonly google: "google";
    readonly apple: "apple";
};
export type AuthType = (typeof AuthType)[keyof typeof AuthType];
