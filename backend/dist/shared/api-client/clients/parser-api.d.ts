import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { BookTemplate } from '../models/index.js';
import { BookTemplateCatalogOutput } from '../models/index.js';
import { ParserDto } from '../models/index.js';
import { UnfoldOutput } from '../models/index.js';
export declare const ParserApiAxiosParamCreator: (configuration?: Configuration) => {
    bySlug: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    catalog: (searchTerm?: string, page?: number, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    parse: (parserDto: ParserDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    remove: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    unfold: (file?: File, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const ParserApiFp: (configuration?: Configuration) => {
    bySlug(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BookTemplate>>;
    catalog(searchTerm?: string, page?: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<BookTemplateCatalogOutput>>;
    parse(parserDto: ParserDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    remove(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    unfold(file?: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UnfoldOutput>>;
};
export declare const ParserApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    bySlug(slug: string, options?: any): AxiosPromise<BookTemplate>;
    catalog(searchTerm?: string, page?: number, options?: any): AxiosPromise<BookTemplateCatalogOutput>;
    parse(parserDto: ParserDto, options?: any): AxiosPromise<void>;
    remove(slug: string, options?: any): AxiosPromise<void>;
    unfold(file?: File, options?: any): AxiosPromise<UnfoldOutput>;
};
export declare class ParserApi extends BaseAPI {
    bySlug(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<BookTemplate, any, {}, any>>;
    catalog(searchTerm?: string, page?: number, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<BookTemplateCatalogOutput, any, {}, any>>;
    parse(parserDto: ParserDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    remove(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    unfold(file?: File, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<UnfoldOutput, any, {}, any>>;
}
