import { haptics } from '@/utils/haptics'
import { openExternalUrl } from '@/utils/linking'
import { Alert } from 'react-native'

export interface ConfirmReaderLinkOptions {
	href: string
	text?: string
	onFollowInternalLink: (targetId: string) => void
}

const isSupportedExternalScheme = (url: string) =>
	/^(?:https?:|mailto:|tel:)/i.test(url.trim())

const extractInternalTargetId = (href: string): string | null => {
	const trimmed = href.trim()
	if (trimmed.startsWith('#')) {
		return trimmed.slice(1).trim() || null
	}
	if (!isSupportedExternalScheme(trimmed)) {
		const hashIndex = trimmed.indexOf('#')
		if (hashIndex !== -1) {
			return trimmed.slice(hashIndex + 1).trim() || null
		}
	}
	return null
}

export const confirmReaderLinkPress = ({
	href,
	text,
	onFollowInternalLink
}: ConfirmReaderLinkOptions) => {
	const trimmed = href.trim()
	if (!trimmed) return

	const internalTargetId = extractInternalTargetId(trimmed)
	if (internalTargetId) {
		haptics.light()
		const label = text?.trim()
		const labelPrefix = label ? `"${label}"\n\n` : ''
		Alert.alert(
			'Follow link?',
			`${labelPrefix}Are you sure you want to follow this link?`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Follow',
					onPress: () => {
						haptics.light()
						onFollowInternalLink(internalTargetId)
					}
				}
			]
		)
		return
	}

	if (isSupportedExternalScheme(trimmed)) {
		haptics.light()
		Alert.alert(
			'Follow link?',
			`Are you sure you want to open this link?\n\n${trimmed}`,
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Open',
					onPress: () => {
						haptics.light()
						void openExternalUrl(trimmed, 'Open link from reader')
					}
				}
			]
		)
	}
}
