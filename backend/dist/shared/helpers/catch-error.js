import { globalErrors } from '../errors.js';
export const errorCatch = (error) => {
    if (typeof error === 'string')
        return error;
    if (typeof error?.response?.data?.message === 'string')
        return error.response.data.message;
    if (Array.isArray(error?.response?.data?.message))
        return error.response.data.message.map((m) => m).join(', ');
    if (typeof error.message === 'string')
        return error.message;
    return globalErrors.somethingWrong;
};
//# sourceMappingURL=catch-error.js.map