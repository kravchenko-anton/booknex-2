import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const GenreApiAxiosParamCreator = function (configuration) {
    return {
        byId: async (id, options = {}) => {
            assertParamExists('byId', 'id', id);
            const localVarPath = `/genre/by-id/{slug}`
                .replace(`{${"id"}}`, encodeURIComponent(String(id)));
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
        catalog: async (options = {}) => {
            const localVarPath = `/genre`;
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
export const GenreApiFp = function (configuration) {
    const localVarAxiosParamCreator = GenreApiAxiosParamCreator(configuration);
    return {
        async byId(id, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.byId(id, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GenreApi.byId']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        async catalog(options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.catalog(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['GenreApi.catalog']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const GenreApiFactory = function (configuration, basePath, axios) {
    const localVarFp = GenreApiFp(configuration);
    return {
        byId(id, options) {
            return localVarFp.byId(id, options).then((request) => request(axios, basePath));
        },
        catalog(options) {
            return localVarFp.catalog(options).then((request) => request(axios, basePath));
        },
    };
};
export class GenreApi extends BaseAPI {
    byId(id, options) {
        return GenreApiFp(this.configuration).byId(id, options).then((request) => request(this.axios, this.basePath));
    }
    catalog(options) {
        return GenreApiFp(this.configuration).catalog(options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=genre-api.js.map