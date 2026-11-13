export const days = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday'
]

/** Monday-first week labels matching JS getDay() via dayJsIndex. */
export const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

/** JS Date.getDay() for each daysOfWeek entry: Mon=1 … Sat=6, Sun=0 */
export const dayJsIndex = (day: (typeof daysOfWeek)[number]): number =>
	day === 'Sun' ? 0 : daysOfWeek.indexOf(day) + 1

export const startOfLocalDay = (date: Date) => {
	const d = new Date(date)
	d.setHours(0, 0, 0, 0)
	return d
}

export const endOfLocalDay = (date: Date) => {
	const d = new Date(date)
	d.setHours(23, 59, 59, 999)
	return d
}

/** Monday 00:00:00.000 – Sunday 23:59:59.999 of the week containing `reference`. */
export const getWeekBounds = (reference: Date = new Date()) => {
	const today = startOfLocalDay(reference)
	const day = today.getDay()
	const mondayOffset = day === 0 ? -6 : 1 - day
	const firstDay = new Date(today)
	firstDay.setDate(today.getDate() + mondayOffset)
	const lastDay = endOfLocalDay(
		new Date(firstDay.getFullYear(), firstDay.getMonth(), firstDay.getDate() + 6)
	)
	return { firstDay, lastDay }
}

export const isThisWeek = (date: Date, reference: Date = new Date()) => {
	const { firstDay, lastDay } = getWeekBounds(reference)
	const time = date.getTime()
	return time >= firstDay.getTime() && time <= lastDay.getTime()
}

export const pepTalks = [
	{
		lessThan: 1,
		text: "You read less than my cat. And I don't have a cat."
	},
	{
		lessThan: 3,
		text: 'Not bad, not bad. Off to a great start!'
	},
	{
		lessThan: 5,
		text: 'Now we are talking. Keep the streak alive!'
	},
	{
		lessThan: 10,
		text: 'You are on the right track. Keep the pages turning!'
	},
	{
		lessThan: 15,
		text: 'If there was a reward for reading, you would get it.'
	},
	{
		lessThan: 50,
		text: 'You have exceeded all expectations. Keep it up.'
	},
	{
		lessThan: 100,
		text: 'Well, at first I doubted that you would last that long.'
	},
	{
		lessThan: 200,
		text: 'You read more than many people read in a year.'
	},
	{
		lessThan: 400,
		text: 'I never cease to be amazed by your abilities.'
	},
	{
		lessThan: 800,
		text: 'Even I got a bald spot from your streak'
	},
	{
		lessThan: 1000,
		text: 'You read more than I can imagine.'
	}
]
