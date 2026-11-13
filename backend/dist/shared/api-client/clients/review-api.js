import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const ReviewApiAxiosParamCreator = function (configuration) {
    return {
        review: async (slug, reviewDto, options = {}) => {
            assertParamExists('review', 'slug', slug);
            assertParamExists('review', 'reviewDto', reviewDto);
            const localVarPath = `/review/review/{slug}`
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
            localVarRequestOptions.data = serializeDataIfNeeded(reviewDto, localVarRequestOptions, configuration);
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const ReviewApiFp = function (configuration) {
    const localVarAxiosParamCreator = ReviewApiAxiosParamCreator(configuration);
    return {
        async review(slug, reviewDto, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.review(slug, reviewDto, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['ReviewApi.review']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const ReviewApiFactory = function (configuration, basePath, axios) {
    const localVarFp = ReviewApiFp(configuration);
    return {
        review(slug, reviewDto, options) {
            return localVarFp.review(slug, reviewDto, options).then((request) => request(axios, basePath));
        },
    };
};
export class ReviewApi extends BaseAPI {
    review(slug, reviewDto, options) {
        return ReviewApiFp(this.configuration).review(slug, reviewDto, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=review-api.js.map