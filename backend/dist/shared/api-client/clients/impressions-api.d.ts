import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { ImpressionsDto } from '../models/index.js';
export declare const ImpressionsApiAxiosParamCreator: (configuration?: Configuration) => {
    impressions: (slug: string, impressionsDto: ImpressionsDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const ImpressionsApiFp: (configuration?: Configuration) => {
    impressions(slug: string, impressionsDto: ImpressionsDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const ImpressionsApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    impressions(slug: string, impressionsDto: ImpressionsDto, options?: any): AxiosPromise<void>;
};
export declare class ImpressionsApi extends BaseAPI {
    impressions(slug: string, impressionsDto: ImpressionsDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
