import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { ReviewDto } from '../models/index.js';
export declare const ReviewApiAxiosParamCreator: (configuration?: Configuration) => {
    review: (slug: string, reviewDto: ReviewDto, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const ReviewApiFp: (configuration?: Configuration) => {
    review(slug: string, reviewDto: ReviewDto, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<void>>;
};
export declare const ReviewApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    review(slug: string, reviewDto: ReviewDto, options?: any): AxiosPromise<void>;
};
export declare class ReviewApi extends BaseAPI {
    review(slug: string, reviewDto: ReviewDto, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<void, any, {}, any>>;
}
