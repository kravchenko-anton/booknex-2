declare const AuthOutput_base: new () => {
    accessToken: string;
    user: {
        email: string;
        role: "user" | "admin";
    };
    refreshToken: string;
    type?: string | undefined;
};
export declare class AuthOutput extends AuthOutput_base {
}
declare const GoogleAuthDto_base: new () => {
    socialId: string;
};
export declare class GoogleAuthDto extends GoogleAuthDto_base {
}
declare const AppleAuthDto_base: new () => {
    socialId: string;
};
export declare class AppleAuthDto extends AppleAuthDto_base {
}
declare const RefreshDto_base: new () => {
    refreshToken: string;
};
export declare class RefreshDto extends RefreshDto_base {
}
declare const AuthDto_base: new () => {
    password: string;
    email: string;
};
export declare class AuthDto extends AuthDto_base {
}
export {};
