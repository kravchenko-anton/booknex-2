import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { FindOneGenreOutput } from '../models/index.js';
import { ShortGenre } from '../models/index.js';
export declare const GenreApiAxiosParamCreator: (configuration?: Configuration) => {
    byId: (id: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    catalog: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const GenreApiFp: (configuration?: Configuration) => {
    byId(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FindOneGenreOutput>>;
    catalog(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ShortGenre>>>;
};
export declare const GenreApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    byId(id: string, options?: any): AxiosPromise<FindOneGenreOutput>;
    catalog(options?: any): AxiosPromise<Array<ShortGenre>>;
};
export declare class GenreApi extends BaseAPI {
    byId(id: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<FindOneGenreOutput, any, {}, any>>;
    catalog(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ShortGenre[], any, {}, any>>;
}
