import { errorCatch } from '@/shared/helpers/catch-error'
import {
	type ErrorReportContext,
	markErrorToasted,
	reportError,
	wasErrorToasted
} from '@/utils/error-tracking'
import { haptics } from '@/utils/haptics'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import Toast from 'react-native-toast-message'

const toastBottomOffset =
	80 + (initialWindowMetrics?.insets.bottom ?? 0)

export type ErrorToastContext = ErrorReportContext & {
	text2?: string
}

export const errorToast = (
	error: unknown,
	context?: ErrorToastContext
) => {
	const message = errorCatch(error)
	const record = reportError(
		error,
		context ?? {
			scope: 'ui:error-toast',
			action: 'Show error notification',
			extra: { displayedMessage: message }
		}
	)

	if (wasErrorToasted(error, message)) {
		return
	}
	markErrorToasted(error, message)
	haptics.error()

	const subtitle =
		context?.text2 ??
		(__DEV__ && record?.code ? `${record.id} · ${record.code}` : undefined)

	Toast.show({
		type: 'error',
		text1: message,
		...(subtitle ? { text2: subtitle } : {}),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		visibilityTime: 4500,
		swipeable: true
	})
}

export const infoToast = (message: string, text2?: string) => {
	haptics.warning()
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
	haptics.success()
	Toast.show({
		type: 'success',
		text1: message,
		...(text2 ? { text2 } : {}),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}
