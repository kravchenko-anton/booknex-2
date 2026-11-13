import 'dayjs'

declare module 'dayjs' {
	interface Dayjs {
		utc(keepLocalTime?: boolean): Dayjs
	}
}
