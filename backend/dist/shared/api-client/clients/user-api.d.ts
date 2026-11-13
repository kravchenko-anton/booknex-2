import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { ReadingHistory } from '../models/index.js';
import { UserCatalogOutput } from '../models/index.js';
import { UserLibraryOutput } from '../models/index.js';
import { UserStatistics } from '../models/index.js';
export declare const UserApiAxiosParamCreator: (configuration?: Configuration) => {
    adjustGoal: (goal: number, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    catalog: (searchTerm: string, cursor: number, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    finishReading: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    isSaved: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    library: (readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    remove: (id: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    removeFromLibrary: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    startReading: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    statistics: (readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    syncHistory: (readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    toggleSave: (slug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const UserApiFp: (configuration?: Configuration) => {
    adjustGoal(goal: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    catalog(searchTerm: string, cursor: number, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UserCatalogOutput>>;
    finishReading(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    isSaved(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<boolean>>;
    library(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UserLibraryOutput>>;
    remove(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    removeFromLibrary(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    startReading(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    statistics(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UserStatistics>>;
    syncHistory(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    toggleSave(slug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<boolean>>;
};
export declare const UserApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    adjustGoal(goal: number, options?: any): AxiosPromise<void>;
    catalog(searchTerm: string, cursor: number, options?: any): AxiosPromise<UserCatalogOutput>;
    finishReading(slug: string, options?: any): AxiosPromise<void>;
    isSaved(slug: string, options?: any): AxiosPromise<boolean>;
    library(readingHistory: Array<ReadingHistory>, options?: any): AxiosPromise<UserLibraryOutput>;
    remove(id: string, options?: any): AxiosPromise<void>;
    removeFromLibrary(slug: string, options?: any): AxiosPromise<void>;
    startReading(slug: string, options?: any): AxiosPromise<void>;
    statistics(readingHistory: Array<ReadingHistory>, options?: any): AxiosPromise<UserStatistics>;
    syncHistory(readingHistory: Array<ReadingHistory>, options?: any): AxiosPromise<void>;
    toggleSave(slug: string, options?: any): AxiosPromise<boolean>;
};
export declare class UserApi extends BaseAPI {
    adjustGoal(goal: number, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    catalog(searchTerm: string, cursor: number, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<UserCatalogOutput, any, {}, any>>;
    finishReading(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    isSaved(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
    library(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<UserLibraryOutput, any, {}, any>>;
    remove(id: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    removeFromLibrary(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    startReading(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    statistics(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<UserStatistics, any, {}, any>>;
    syncHistory(readingHistory: Array<ReadingHistory>, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    toggleSave(slug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
}
