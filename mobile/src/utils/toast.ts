import { errorCatch } from '@/shared/helpers/catch-error'
import Toast from 'react-native-toast-message'
import { initialWindowMetrics } from 'react-native-safe-area-context'

const toastBottomOffset =
	80 + (initialWindowMetrics?.insets.bottom ?? 0)

export const errorToast = (error: unknown) => {
	Toast.show({
		type: 'error',
		text1: errorCatch(error),
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}

export const infoToast = (message: string) => {
	Toast.show({
		type: 'info',
		text1: message,
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}

export const successToast = (message: string) => {
	Toast.show({
		type: 'success',
		text1: message,
		position: 'bottom',
		bottomOffset: toastBottomOffset,
		swipeable: true
	})
}
