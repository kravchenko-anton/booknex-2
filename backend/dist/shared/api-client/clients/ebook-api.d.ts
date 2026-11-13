import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { EbookOutput } from '../models/index.js';
import { StoredEBook } from '../models/index.js';
export declare const EbookApiAxiosParamCreator: (configuration?: Configuration) => {
    ebookBySlug: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    storedEbookBySlug: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const EbookApiFp: (configuration?: Configuration) => {
    ebookBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<EbookOutput>>;
    storedEbookBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<StoredEBook>>>;
};
export declare const EbookApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    ebookBySlug(slug: string, options?: any): AxiosPromise<EbookOutput>;
    storedEbookBySlug(slug: string, options?: any): AxiosPromise<Array<StoredEBook>>;
};
export declare class EbookApi extends BaseAPI {
    ebookBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<EbookOutput, any, {}, any>>;
    storedEbookBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<StoredEBook[], any, {}, any>>;
}
