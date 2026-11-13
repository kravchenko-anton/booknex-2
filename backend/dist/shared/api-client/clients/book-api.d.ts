import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { CatalogOutput } from '../models/index.js';
import { CreateBookDto } from '../models/index.js';
import { FullBook } from '../models/index.js';
import { InfoBySlug } from '../models/index.js';
import { UpdateBookDto } from '../models/index.js';
export declare const BookApiAxiosParamCreator: (configuration?: Configuration) => {
    adminInfoById: (id: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    catalog: (searchTerm: string, page: number, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    create: (createBookDto: CreateBookDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    infoBySlug: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    remove: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    update: (slug: string, updateBookDto: UpdateBookDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const BookApiFp: (configuration?: Configuration) => {
    adminInfoById(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<FullBook>>;
    catalog(searchTerm: string, page: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<CatalogOutput>>;
    create(createBookDto: CreateBookDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    infoBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<InfoBySlug>>;
    remove(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    update(slug: string, updateBookDto: UpdateBookDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const BookApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    adminInfoById(id: string, options?: any): AxiosPromise<FullBook>;
    catalog(searchTerm: string, page: number, options?: any): AxiosPromise<CatalogOutput>;
    create(createBookDto: CreateBookDto, options?: any): AxiosPromise<void>;
    infoBySlug(slug: string, options?: any): AxiosPromise<InfoBySlug>;
    remove(slug: string, options?: any): AxiosPromise<void>;
    update(slug: string, updateBookDto: UpdateBookDto, options?: any): AxiosPromise<void>;
};
export declare class BookApi extends BaseAPI {
    adminInfoById(id: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<FullBook, any, {}, any>>;
    catalog(searchTerm: string, page: number, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<CatalogOutput, any, {}, any>>;
    create(createBookDto: CreateBookDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    infoBySlug(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<InfoBySlug, any, {}, any>>;
    remove(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    update(slug: string, updateBookDto: UpdateBookDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
