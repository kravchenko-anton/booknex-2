import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const ImpressionApiAxiosParamCreator = function (configuration) {
    return {
        impression: async (slug, impressionDto, options = {}) => {
            assertParamExists('impression', 'slug', slug);
            assertParamExists('impression', 'impressionDto', impressionDto);
            const localVarPath = `/impression/impression/{slug}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(impressionDto, localVarRequestOptions, configuration);
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const ImpressionApiFp = function (configuration) {
    const localVarAxiosParamCreator = ImpressionApiAxiosParamCreator(configuration);
    return {
        async impression(slug, impressionDto, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.impression(slug, impressionDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ImpressionApi.impression']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const ImpressionApiFactory = function (configuration, basePath, axios) {
    const localVarFp = ImpressionApiFp(configuration);
    return {
        impression(slug, impressionDto, options) {
            return localVarFp.impression(slug, impressionDto, options).then((request) => request(axios, basePath));
        },
    };
};
export class ImpressionApi extends BaseAPI {
    impression(slug, impressionDto, options) {
        return ImpressionApiFp(this.configuration).impression(slug, impressionDto, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=impression-api.js.map