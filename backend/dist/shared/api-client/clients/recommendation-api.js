import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const RecommendationApiAxiosParamCreator = function (configuration) {
    return {
        currentRecommendation: async (options = {}) => {
            const localVarPath = `/recommendation/recommendation-genre`;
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
        updateRecommendation: async (updateRecommendationDto, options = {}) => {
            assertParamExists('updateRecommendation', 'updateRecommendationDto', updateRecommendationDto);
            const localVarPath = `/recommendation/update-recommendation`;
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            await setBearerAuthToObject(localVarHeaderParameter, configuration);
            localVarHeaderParameter['Content-Type'] = 'application/json';
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            localVarRequestOptions.data = serializeDataIfNeeded(updateRecommendationDto, localVarRequestOptions, configuration);
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const RecommendationApiFp = function (configuration) {
    const localVarAxiosParamCreator = RecommendationApiAxiosParamCreator(configuration);
    return {
        async currentRecommendation(options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.currentRecommendation(options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RecommendationApi.currentRecommendation']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
        async updateRecommendation(updateRecommendationDto, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.updateRecommendation(updateRecommendationDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['RecommendationApi.updateRecommendation']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const RecommendationApiFactory = function (configuration, basePath, axios) {
    const localVarFp = RecommendationApiFp(configuration);
    return {
        currentRecommendation(options) {
            return localVarFp.currentRecommendation(options).then((request) => request(axios, basePath));
        },
        updateRecommendation(updateRecommendationDto, options) {
            return localVarFp.updateRecommendation(updateRecommendationDto, options).then((request) => request(axios, basePath));
        },
    };
};
export class RecommendationApi extends BaseAPI {
    currentRecommendation(options) {
        return RecommendationApiFp(this.configuration).currentRecommendation(options).then((request) => request(this.axios, this.basePath));
    }
    updateRecommendation(updateRecommendationDto, options) {
        return RecommendationApiFp(this.configuration).updateRecommendation(updateRecommendationDto, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=recommendation-api.js.map