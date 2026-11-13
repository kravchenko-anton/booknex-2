import { globalErrors } from '@/shared/errors'
import { errorCatch } from '@/shared/helpers/catch-error'
import {
	type ErrorReportContext,
	markErrorToasted,
	reportError,
	wasErrorToasted
} from '@/utils/error-tracking'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message'

const toastBottomOffset =
	80 + (initialWindowMetrics?.insets.bottom ?? 0)

export type ErrorToastContext = ErrorReportContext & {
	text2?: string
	userMessage?: string
	hideInProd?: boolean
}

const getUserFacingErrorMessage = (
	error: unknown,
	internalMessage: string,
	context?: ErrorToastContext
): string => {
	if (__DEV__) {
		return internalMessage
	}

	if (context?.userMessage) {
		return context.userMessage
	}

	if (typeof error === 'string' && !context?.hideInProd) {
		return internalMessage
	}

	return globalErrors.somethingWrong
}

export const errorToast = (
	error: unknown,
	context?: ErrorToastContext
) => {
	const internalMessage = errorCatch(error)
	const record = reportError(
		error,
		context ?? {
			scope: 'ui:error-toast',
			action: 'Show error notification',
			extra: { internalMessage }
		}
	)

	const displayedMessage = getUserFacingErrorMessage(
		error,
		internalMessage,
		context
	)

	if (wasErrorToasted(error, internalMessage)) {
		return
	}
	markErrorToasted(error, internalMessage)

	const subtitle =
		__DEV__
			? context?.text2 ??
				(record?.code ? `${record.id} · ${record.code}` : undefined)
			: undefined

	Toast.show({
		type: 'error',
		text1: displayedMessage,
		...(subtitle ? { text2: subtitle } : {}),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		visibilityTime: 4500,
		swipeable: true
	})
}

export const infoToast = (message: string, text2?: string) => {
	Toast.show({
		type: 'info',
		text1: message,
		...(text2 ? { text2 } : {}),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}

export const successToast = (message: string, text2?: string) => {
	Toast.show({
		type: 'success',
		text1: message,
		...(text2 ? { text2 } : {}),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}
