import { globalErrors } from '../errors'

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null

export const errorCatch = (error: unknown): string => {
	if (typeof error === 'string') {
		const trimmed = error.trim()
		return trimmed.length > 0 ? trimmed : globalErrors.somethingWrong
	}

	if (!isRecord(error)) {
		return globalErrors.somethingWrong
	}

	const response = isRecord(error.response) ? error.response : undefined
	const data = response && isRecord(response.data) ? response.data : undefined
	const responseMessage = data?.message

	if (typeof responseMessage === 'string' && responseMessage.trim().length > 0) {
		return responseMessage.trim()
	}

	// Check validation errors from class-validator
	if (Array.isArray(responseMessage) && responseMessage.length > 0) {
		return responseMessage.map(item => String(item)).join(', ')
	}

	if (error.code === 'ECONNABORTED') {
		return 'Request timed out, please try again.'
	}

	if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
		return 'Network error, check your internet connection.'
	}

	if (typeof error.message === 'string' && error.message.trim().length > 0) {
		return error.message.trim()
	}

	return globalErrors.somethingWrong
}
