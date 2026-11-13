import Constants from 'expo-constants'
import { createMMKV } from 'react-native-mmkv'

const createMemoryStorage = () => {
	const map = new Map<string, string>()
	return {
		set: (key: string, value: string | number | boolean) => {
			map.set(key, String(value))
		},
		getString: (key: string) => map.get(key),
		remove: (key: string) => {
			map.delete(key)
		}
	}
}

// Expo Go has no MMKV native module — use in-memory storage until the
// development build is installed.
// This module must not import App: auth state is read while App is still loading.
export const storage =
	Constants.appOwnership === 'expo'
		? createMemoryStorage()
		: createMMKV({
				id: 'app'
			})
