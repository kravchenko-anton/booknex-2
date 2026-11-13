import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { CreateReaction } from '../models/index.js';
import { ReactionByBookOutput } from '../models/index.js';
import { ReactionListOutput } from '../models/index.js';
import { UpdateReaction } from '../models/index.js';
export declare const ReactionApiAxiosParamCreator: (configuration?: Configuration) => {
    create: (createReaction: CreateReaction, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    reactionByBook: (bookSlug: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    reactionList: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    remove: (id: string, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    update: (updateReaction: UpdateReaction, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const ReactionApiFp: (configuration?: Configuration) => {
    create(createReaction: CreateReaction, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    reactionByBook(bookSlug: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ReactionByBookOutput>>>;
    reactionList(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ReactionListOutput>>>;
    remove(id: string, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
    update(updateReaction: UpdateReaction, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const ReactionApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    create(createReaction: CreateReaction, options?: any): AxiosPromise<void>;
    reactionByBook(bookSlug: string, options?: any): AxiosPromise<Array<ReactionByBookOutput>>;
    reactionList(options?: any): AxiosPromise<Array<ReactionListOutput>>;
    remove(id: string, options?: any): AxiosPromise<void>;
    update(updateReaction: UpdateReaction, options?: any): AxiosPromise<void>;
};
export declare class ReactionApi extends BaseAPI {
    create(createReaction: CreateReaction, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    reactionByBook(bookSlug: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ReactionByBookOutput[], any, {}, any>>;
    reactionList(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ReactionListOutput[], any, {}, any>>;
    remove(id: string, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
    update(updateReaction: UpdateReaction, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
