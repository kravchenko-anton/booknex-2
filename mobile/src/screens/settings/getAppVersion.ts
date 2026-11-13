import * as Application from 'expo-application'

export function useOTAVersion() {
	const version = Application.nativeApplicationVersion ?? 'dev'
	const build = Application.nativeBuildVersion
	const appVersion = build ? `${version} (${build})` : version
	return { appVersion }
}
