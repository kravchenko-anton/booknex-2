import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const ImpressionsApiAxiosParamCreator = function (configuration) {
    return {
        impressions: async (slug, impressionsDto, options = {}) => {
            assertParamExists('impressions', 'slug', slug);
            assertParamExists('impressions', 'impressionsDto', impressionsDto);
            const localVarPath = `/impressions/impressions/{slug}`
                .replace(`{${"slug"}}`, encodeURIComponent(String(slug)));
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
            localVarRequestOptions.data = serializeDataIfNeeded(impressionsDto, localVarRequestOptions, configuration);
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const ImpressionsApiFp = function (configuration) {
    const localVarAxiosParamCreator = ImpressionsApiAxiosParamCreator(configuration);
    return {
        async impressions(slug, impressionsDto, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.impressions(slug, impressionsDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ImpressionsApi.impressions']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const ImpressionsApiFactory = function (configuration, basePath, axios) {
    const localVarFp = ImpressionsApiFp(configuration);
    return {
        impressions(slug, impressionsDto, options) {
            return localVarFp.impressions(slug, impressionsDto, options).then((request) => request(axios, basePath));
        },
    };
};
export class ImpressionsApi extends BaseAPI {
    impressions(slug, impressionsDto, options) {
        return ImpressionsApiFp(this.configuration).impressions(slug, impressionsDto, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=impressions-api.js.map