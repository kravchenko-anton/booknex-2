import { errorToast } from '@/utils/toast'
import { Linking } from 'react-native'

export const openExternalUrl = async (url: string, actionLabel: string) => {
	try {
		await Linking.openURL(url)
	} catch (error) {
		errorToast(error, {
			scope: 'linking:open-url',
			action: actionLabel,
			extra: { url }
		})
	}
}
