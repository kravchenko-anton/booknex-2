import Constants from 'expo-constants'

const defaultStorageUrl = 'https://f005.backblazeb2.com/file/Booknex'

const extra = Constants.expoConfig?.extra as { storageUrl?: string } | undefined

export const getFileUrl = (path: string) => {
	if (path?.startsWith('http')) return path
	const base = (
		extra?.storageUrl ??
		process.env.EXPO_PUBLIC_STORAGE_URL ??
		process.env.STORAGE_URL ??
		defaultStorageUrl
	).replace(/\/$/, '')
	return `${base}/${path}`
}
