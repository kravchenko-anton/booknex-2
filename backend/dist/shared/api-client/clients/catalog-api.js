import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const CatalogApiAxiosParamCreator = function (configuration) {
    return {
        featured: async (options = {}) => {
            const localVarPath = `/catalog/featured`;
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            await setBearerAuthToObject(localVarHeaderParameter, configuration);
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        picksOfTheWeek: async (options = {}) => {
            const localVarPath = `/catalog/picks-of-the-week`;
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            await setBearerAuthToObject(localVarHeaderParameter, configuration);
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
        search: async (query, options = {}) => {
            assertParamExists('search', 'query', query);
            const localVarPath = `/catalog/search/{query}`
                .replace(`{${"query"}}`, encodeURIComponent(String(query)));
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            await setBearerAuthToObject(localVarHeaderParameter, configuration);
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
export const CatalogApiFp = function (configuration) {
    const localVarAxiosParamCreator = CatalogApiAxiosParamCreator(configuration);
    return {
        async featured(options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.featured(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CatalogApi.featured']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        async picksOfTheWeek(options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.picksOfTheWeek(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CatalogApi.picksOfTheWeek']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        async search(query, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.search(query, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['CatalogApi.search']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const CatalogApiFactory = function (configuration, basePath, axios) {
    const localVarFp = CatalogApiFp(configuration);
    return {
        featured(options) {
            return localVarFp.featured(options).then((request) => request(axios, basePath));
        },
        picksOfTheWeek(options) {
            return localVarFp.picksOfTheWeek(options).then((request) => request(axios, basePath));
        },
        search(query, options) {
            return localVarFp.search(query, options).then((request) => request(axios, basePath));
        },
    };
};
export class CatalogApi extends BaseAPI {
    featured(options) {
        return CatalogApiFp(this.configuration).featured(options).then((request) => request(this.axios, this.basePath));
    }
    picksOfTheWeek(options) {
        return CatalogApiFp(this.configuration).picksOfTheWeek(options).then((request) => request(this.axios, this.basePath));
    }
    search(query, options) {
        return CatalogApiFp(this.configuration).search(query, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=catalog-api.js.map