import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { ImpressionDto } from '../models/index.js';
export declare const ImpressionApiAxiosParamCreator: (configuration?: Configuration) => {
    impression: (slug: string, impressionDto: ImpressionDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const ImpressionApiFp: (configuration?: Configuration) => {
    impression(slug: string, impressionDto: ImpressionDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const ImpressionApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    impression(slug: string, impressionDto: ImpressionDto, options?: any): AxiosPromise<void>;
};
export declare class ImpressionApi extends BaseAPI {
    impression(slug: string, impressionDto: ImpressionDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
