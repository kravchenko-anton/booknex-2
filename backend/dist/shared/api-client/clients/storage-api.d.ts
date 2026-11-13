import type { Configuration } from '../configuration.js';
import type { AxiosPromise, AxiosInstance, RawAxiosRequestConfig } from 'axios';
import { RequestArgs, BaseAPI } from '../base.js';
import { UploadOutputDto } from '../models/index.js';
export declare const StorageApiAxiosParamCreator: (configuration?: Configuration) => {
    upload: (folder: UploadFolderEnum, file?: File, options?: RawAxiosRequestConfig) => Promise<RequestArgs>;
};
export declare const StorageApiFp: (configuration?: Configuration) => {
    upload(folder: UploadFolderEnum, file?: File, options?: RawAxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => AxiosPromise<UploadOutputDto>>;
};
export declare const StorageApiFactory: (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) => {
    upload(folder: UploadFolderEnum, file?: File, options?: any): AxiosPromise<UploadOutputDto>;
};
export declare class StorageApi extends BaseAPI {
    upload(folder: UploadFolderEnum, file?: File, options?: RawAxiosRequestConfig): Promise<import("axios").AxiosResponse<UploadOutputDto, any, {}, any>>;
}
export declare const UploadFolderEnum: {
    readonly Ebooks: "ebooks";
    readonly BooksCovers: "booksCovers";
    readonly ImagesInBook: "imagesInBook";
};
export type UploadFolderEnum = typeof UploadFolderEnum[keyof typeof UploadFolderEnum];
