import { reportError } from '@/utils/error-tracking'
import { errorToast } from '@/utils/toast'
import { Share } from 'react-native'

export const share = async (message: string) => {
	try {
		return await Share.share({
			message
		})
	} catch (error) {
		errorToast(error, {
			scope: 'ui:share',
			action: 'Share content',
			extra: { length: message.length }
		})
		reportError(error, {
			scope: 'ui:share',
			action: 'Share content'
		})
		return null
	}
}
