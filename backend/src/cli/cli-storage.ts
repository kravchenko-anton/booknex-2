import { existsSync } from 'node:fs'

export function resolveCliStoragePath(
	envStoragePath: string | undefined = process.env.STORAGE_PATH,
	defaultMountedPath = '/storage',
	fallbackLocalPath = '.storage'
): string {
	const configured = envStoragePath?.trim()
	if (configured) {
		return configured
	}
	if (existsSync(defaultMountedPath)) {
		return defaultMountedPath
	}
	return fallbackLocalPath
}
