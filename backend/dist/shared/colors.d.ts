export declare const Color: {
    muted: "#1f2123";
    bordered: "#2d2e30";
    background: "#111113";
    foreground: "#18191b";
    primary: "#306A9C";
    black: "#000000";
    gray: "#9F9F9F";
    white: "#F4F3F2";
    danger: "#DC3F41";
    success: "#4CAF50";
    warning: "#f48c06";
    transparent: "transparent";
};
export declare const InnerColor: {
    foreground: "#F4F3F2";
    muted: "#F4F3F2";
    background: "#F4F3F2";
    primary: "#F4F3F2";
    black: "#F4F3F2";
    gray: "#F4F3F2";
    white: "#000000";
    danger: "#F4F3F2";
    success: "#F4F3F2";
    warning: "#000000";
    transparent: "#F4F3F2";
    'white-outlined': "#F4F3F2";
};
export type LineColorType = {
    [K in keyof typeof Color]: (typeof Color)[K];
}[keyof typeof Color];
export type ClampPaletteType = 'foreground' | 'background' | 'muted';
export type VividPaletteType = 'primary' | 'danger' | 'success' | 'warning' | ClampPaletteType;
export interface ColorProperties {
    color?: LineColorType | string;
}
