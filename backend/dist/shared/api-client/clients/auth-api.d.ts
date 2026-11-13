import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { AppleAuthDto } from '../models/index.js';
import { AuthDto } from '../models/index.js';
import { AuthOutput } from '../models/index.js';
import { GoogleAuthDto } from '../models/index.js';
import { RefreshDto } from '../models/index.js';
export declare const AuthApiAxiosParamCreator: (configuration?: Configuration) => {
    googleSign: (googleAuthDto: GoogleAuthDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    appleSign: (appleAuthDto: AppleAuthDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    mailLogin: (authDto: AuthDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    mailRegister: (authDto: AuthDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    refreshToken: (refreshDto: RefreshDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const AuthApiFp: (configuration?: Configuration) => {
    googleSign(googleAuthDto: GoogleAuthDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthOutput>>;
    appleSign(appleAuthDto: AppleAuthDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthOutput>>;
    mailLogin(authDto: AuthDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthOutput>>;
    mailRegister(authDto: AuthDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthOutput>>;
    refreshToken(refreshDto: RefreshDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<AuthOutput>>;
};
export declare const AuthApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    googleSign(googleAuthDto: GoogleAuthDto, options?: any): AxiosPromise<AuthOutput>;
    appleSign(appleAuthDto: AppleAuthDto, options?: any): AxiosPromise<AuthOutput>;
    mailLogin(authDto: AuthDto, options?: any): AxiosPromise<AuthOutput>;
    mailRegister(authDto: AuthDto, options?: any): AxiosPromise<AuthOutput>;
    refreshToken(refreshDto: RefreshDto, options?: any): AxiosPromise<AuthOutput>;
};
export declare class AuthApi extends BaseAPI {
    googleSign(googleAuthDto: GoogleAuthDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<AuthOutput, any, {}, any>>;
    appleSign(appleAuthDto: AppleAuthDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<AuthOutput, any, {}, any>>;
    mailLogin(authDto: AuthDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<AuthOutput, any, {}, any>>;
    mailRegister(authDto: AuthDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<AuthOutput, any, {}, any>>;
    refreshToken(refreshDto: RefreshDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<AuthOutput, any, {}, any>>;
}
