import globalAxios from 'axios';
import { DUMMY_BASE_URL, assertParamExists, setBearerAuthToObject, setSearchParams, toPathString, createRequestFunction } from '../common.js';
import { BASE_PATH, BaseAPI, operationServerMap } from '../base.js';
export const StorageApiAxiosParamCreator = function (configuration) {
    return {
        upload: async (folder, file, options = {}) => {
            assertParamExists('upload', 'folder', folder);
            const localVarPath = `/storage/{folder}`
                .replace(`{${"folder"}}`, encodeURIComponent(String(folder)));
            const localVarUrlObj = new URL(localVarPath, DUMMY_BASE_URL);
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {};
            const localVarQueryParameter = {};
            const localVarFormParams = new ((configuration && configuration.formDataCtor) || FormData)();
            await setBearerAuthToObject(localVarHeaderParameter, configuration);
            if (file !== undefined) {
                localVarFormParams.append('file', file);
            }
            localVarHeaderParameter['Content-Type'] = 'multipart/form-data';
            setSearchParams(localVarUrlObj, localVarQueryParameter);
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            localVarRequestOptions.data = localVarFormParams;
            return {
                url: toPathString(localVarUrlObj),
                options: localVarRequestOptions,
            };
        },
    };
};
export const StorageApiFp = function (configuration) {
    const localVarAxiosParamCreator = StorageApiAxiosParamCreator(configuration);
    return {
        async upload(folder, file, options) {
            const localVarAxiosArgs = await localVarAxiosParamCreator.upload(folder, file, options);
            const localVarOperationServerIndex = configuration?.serverIndex ?? 0;
            const localVarOperationServerBasePath = operationServerMap['StorageApi.upload']?.[localVarOperationServerIndex]?.url;
            return (axios, basePath) => createRequestFunction(localVarAxiosArgs, globalAxios, BASE_PATH, configuration)(axios, localVarOperationServerBasePath || basePath);
        },
    };
};
export const StorageApiFactory = function (configuration, basePath, axios) {
    const localVarFp = StorageApiFp(configuration);
    return {
        upload(folder, file, options) {
            return localVarFp.upload(folder, file, options).then((request) => request(axios, basePath));
        },
    };
};
export class StorageApi extends BaseAPI {
    upload(folder, file, options) {
        return StorageApiFp(this.configuration).upload(folder, file, options).then((request) => request(this.axios, this.basePath));
    }
}
export const UploadFolderEnum = {
    Ebooks: 'ebooks',
    BooksCovers: 'booksCovers',
    ImagesInBook: 'imagesInBook'
};
//# sourceMappingURL=storage-api.js.map