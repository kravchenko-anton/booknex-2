import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
export declare const HealthApiAxiosParamCreator: (configuration?: Configuration) => {
    check: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const HealthApiFp: (configuration?: Configuration) => {
    check(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<object>>;
};
export declare const HealthApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    check(options?: any): AxiosPromise<object>;
};
export declare class HealthApi extends BaseAPI {
    check(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<object, any, {}, any>>;
}
