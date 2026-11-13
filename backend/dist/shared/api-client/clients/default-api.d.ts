import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { GptExplain } from '../models/index.js';
import { TranslateText } from '../models/index.js';
export declare const DefaultApiAxiosParamCreator: (configuration?: Configuration) => {
    gptExplain: (gptExplain: GptExplain, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    index: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    translate: (translateText: TranslateText, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const DefaultApiFp: (configuration?: Configuration) => {
    gptExplain(gptExplain: GptExplain, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    index(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    translate(translateText: TranslateText, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const DefaultApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    gptExplain(gptExplain: GptExplain, options?: any): AxiosPromise<void>;
    index(options?: any): AxiosPromise<void>;
    translate(translateText: TranslateText, options?: any): AxiosPromise<void>;
};
export declare class DefaultApi extends BaseAPI {
    gptExplain(gptExplain: GptExplain, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    index(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    translate(translateText: TranslateText, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
