import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { FeaturedOutput } from '../models/index.js';
import { ShortBook } from '../models/index.js';
export declare const CatalogApiAxiosParamCreator: (configuration?: Configuration) => {
    featured: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    picksOfTheWeek: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    search: (query: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const CatalogApiFp: (configuration?: Configuration) => {
    featured(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FeaturedOutput>>;
    picksOfTheWeek(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ShortBook>>>;
    search(query: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ShortBook>>>;
};
export declare const CatalogApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    featured(options?: any): AxiosPromise<FeaturedOutput>;
    picksOfTheWeek(options?: any): AxiosPromise<Array<ShortBook>>;
    search(query: string, options?: any): AxiosPromise<Array<ShortBook>>;
};
export declare class CatalogApi extends BaseAPI {
    featured(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<FeaturedOutput, any, {}, any>>;
    picksOfTheWeek(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ShortBook[], any, {}, any>>;
    search(query: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ShortBook[], any, {}, any>>;
}
