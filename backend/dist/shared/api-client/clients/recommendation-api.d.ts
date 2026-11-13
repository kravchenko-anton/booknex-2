import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { ShortGenre } from '../models/index.js';
import { UpdateRecommendationDto } from '../models/index.js';
export declare const RecommendationApiAxiosParamCreator: (configuration?: Configuration) => {
    currentRecommendation: (options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
    updateRecommendation: (updateRecommendationDto: UpdateRecommendationDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const RecommendationApiFp: (configuration?: Configuration) => {
    currentRecommendation(options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<Array<ShortGenre>>>;
    updateRecommendation(updateRecommendationDto: UpdateRecommendationDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const RecommendationApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    currentRecommendation(options?: any): AxiosPromise<Array<ShortGenre>>;
    updateRecommendation(updateRecommendationDto: UpdateRecommendationDto, options?: any): AxiosPromise<void>;
};
export declare class RecommendationApi extends BaseAPI {
    currentRecommendation(options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<ShortGenre[], any, {}, any>>;
    updateRecommendation(updateRecommendationDto: UpdateRecommendationDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
