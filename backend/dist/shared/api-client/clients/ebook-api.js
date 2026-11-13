import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setSearchParams, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const EbookApiAxiosParamCreator = function (configuration) {
    return {
        ebookBySlug: async (slug, options = {}) => {
            assertParamExists('ebookBySlug', 'slug', slug);
            const localVarPath = `/ebook/ebook/by-slug/{slug}`
                .replace(`{${"slug"}}`, encodeURIComponent(String(slug)));
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        storedEbookBySlug: async (slug, options = {}) => {
            assertParamExists('storedEbookBySlug', 'slug', slug);
            const localVarPath = `/ebook/admin/stored-ebook/{slug}`
                .replace(`{${"slug"}}`, encodeURIComponent(String(slug)));
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const EbookApiFp = function (configuration) {
    const localVarAxiosParamCreator = EbookApiAxiosParamCreator(configuration);
    return {
        async ebookBySlug(slug, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.ebookBySlug(slug, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EbookApi.ebookBySlug']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        async storedEbookBySlug(slug, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.storedEbookBySlug(slug, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['EbookApi.storedEbookBySlug']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const EbookApiFactory = function (configuration, basePath, axios) {
    const localVarFp = EbookApiFp(configuration);
    return {
        ebookBySlug(slug, options) {
            return localVarFp.ebookBySlug(slug, options).then((request) => request(axios, basePath));
        },
        storedEbookBySlug(slug, options) {
            return localVarFp.storedEbookBySlug(slug, options).then((request) => request(axios, basePath));
        },
    };
};
export class EbookApi extends BaseAPI {
    ebookBySlug(slug, options) {
        return EbookApiFp(this.configuration).ebookBySlug(slug, options).then((request) => request(this.axios, this.basePath));
    }
    storedEbookBySlug(slug, options) {
        return EbookApiFp(this.configuration).storedEbookBySlug(slug, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=ebook-api.js.map