export interface AuthOutputUser {
    'email'?: string;
    'role'?: RoleEnum;
}
export declare const RoleEnum: {
    readonly User: "user";
    readonly Admin: "admin";
};
export type RoleEnum = typeof RoleEnum[keyof typeof RoleEnum];
