import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setSearchParams, serializeDataIfNeeded, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const HistoryApiAxiosParamCreator = function (configuration) {
    return {
        sync: async (history, options = {}) => {
            assertParamExists('sync', 'history', history);
            const localVarPath = `/history/sync`;
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            localVarHeaderParameter['Content-Type'] = 'application/json';
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            localVarRequestOptions.data = serializeDataIfNeeded(history, localVarRequestOptions, configuration);
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const HistoryApiFp = function (configuration) {
    const localVarAxiosParamCreator = HistoryApiAxiosParamCreator(configuration);
    return {
        async sync(history, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.sync(history, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['HistoryApi.sync']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const HistoryApiFactory = function (configuration, basePath, axios) {
    const localVarFp = HistoryApiFp(configuration);
    return {
        sync(history, options) {
            return localVarFp.sync(history, options).then((request) => request(axios, basePath));
        },
    };
};
export class HistoryApi extends BaseAPI {
    sync(history, options) {
        return HistoryApiFp(this.configuration).sync(history, options).then((request) => request(this.axios, this.basePath));
    }
}
//# sourceMappingURL=history-api.js.map