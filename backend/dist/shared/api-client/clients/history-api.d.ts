import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { History } from '../models/index.js';
export declare const HistoryApiAxiosParamCreator: (configuration?: Configuration) => {
    sync: (history: History, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const HistoryApiFp: (configuration?: Configuration) => {
    sync(history: History, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<History>>;
};
export declare const HistoryApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    sync(history: History, options?: any): AxiosPromise<History>;
};
export declare class HistoryApi extends BaseAPI {
    sync(history: History, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<History, any, {}, any>>;
}
