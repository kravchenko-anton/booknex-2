// Runs before react-native-reanimated is imported. The library warns at
// import time when the device has Reduce Motion on; we turn that off in App.
const globalObject = globalThis as typeof globalThis & {
	__reanimatedLoggerConfig?: {
		level: number
		strict: boolean
		logFunction: (data: { level: number; message: string }) => void
	}
}

globalObject.__reanimatedLoggerConfig = {
	level: 1,
	strict: true,
	logFunction(data) {
		if (data.message.includes('Reduced motion setting')) return
		if (data.level >= 2) console.error(data.message)
		else console.warn(data.message)
	}
}
