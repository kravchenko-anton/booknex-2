import { describe, expect, it } from 'vitest'
import { fromMinutesToMs } from '../../shared/utils/numberConvertor.js'
import { calculateUserStatistics } from './calculate-user-statistics.js'
import { getWeekBounds, isThisWeek } from '../user.utils.js'

const goalMinutes = 10
const goalMs = fromMinutesToMs(goalMinutes)

const session = (
	startDate: Date,
	readingTimeMs: number,
	id = Math.random().toString(36)
) => ({
	id,
	startDate,
	endDate: new Date(startDate.getTime() + readingTimeMs),
	readingTimeMs,
	progressDelta: 0.1
})

/** Wednesday 2026-11-11 local noon */
const wed = new Date(2026, 10, 11, 12, 0, 0)
/** Sunday 2026-11-15 local noon (same week as wed) */
const sun = new Date(2026, 10, 15, 12, 0, 0)
/** Monday 2026-11-09 */
const mon = new Date(2026, 10, 9, 12, 0, 0)
/** Previous Sunday 2026-11-08 */
const prevSun = new Date(2026, 10, 8, 12, 0, 0)

describe('isThisWeek / getWeekBounds', () => {
	it('treats Monday–Sunday as the week without mutating the reference', () => {
		const reference = new Date(wed)
		const { firstDay, lastDay } = getWeekBounds(reference)
		expect(reference.getTime()).toBe(wed.getTime())
		expect(firstDay.getDay()).toBe(1)
		expect(lastDay.getDay()).toBe(0)
		expect(isThisWeek(mon, wed)).toBe(true)
		expect(isThisWeek(sun, wed)).toBe(true)
		expect(isThisWeek(prevSun, wed)).toBe(false)
	})
})

describe('calculateUserStatistics', () => {
	it('marks Sunday as current day and accumulates Sunday minutes', () => {
		const result = calculateUserStatistics({
			goalMinutes,
			now: sun,
			userHistory: [session(sun, goalMs / 2)]
		})
		const sunday = result.progressByCurrentWeek.find(d => d.day === 'Sun')
		expect(sunday?.isCurrentDay).toBe(true)
		expect(sunday?.readingTimeMs).toBe(goalMs / 2)
		expect(sunday?.dayProgress).toBe(50)
		expect(result.progressByCurrentWeek.filter(d => d.isCurrentDay)).toHaveLength(
			1
		)
	})

	it('includes all Mon–Sun sessions for the current week only', () => {
		const result = calculateUserStatistics({
			goalMinutes,
			now: wed,
			userHistory: [
				session(mon, 60_000),
				session(sun, 120_000),
				session(prevSun, 999_000)
			]
		})
		expect(
			result.progressByCurrentWeek.find(d => d.day === 'Mon')?.readingTimeMs
		).toBe(60_000)
		expect(
			result.progressByCurrentWeek.find(d => d.day === 'Sun')?.readingTimeMs
		).toBe(120_000)
		expect(
			result.progressByCurrentWeek.reduce((sum, d) => sum + d.readingTimeMs, 0)
		).toBe(180_000)
	})

	it('counts consecutive streak ending today, resets on gap', () => {
		const today = new Date(2026, 10, 13, 18, 0, 0) // Fri
		const thu = new Date(2026, 10, 12, 12, 0, 0)
		const wedDay = new Date(2026, 10, 11, 12, 0, 0)
		const monDay = new Date(2026, 10, 9, 12, 0, 0)

		const withGap = calculateUserStatistics({
			goalMinutes,
			now: today,
			userHistory: [
				session(today, goalMs),
				session(thu, goalMs),
				// gap on Wed
				session(monDay, goalMs)
			]
		})
		expect(withGap.userSteak).toBe(2)

		const unbroken = calculateUserStatistics({
			goalMinutes,
			now: today,
			userHistory: [
				session(today, goalMs),
				session(thu, goalMs),
				session(wedDay, goalMs)
			]
		})
		expect(unbroken.userSteak).toBe(3)
	})

	it('keeps streak from yesterday if today has not met the goal yet', () => {
		const today = new Date(2026, 10, 13, 9, 0, 0)
		const yesterday = new Date(2026, 10, 12, 12, 0, 0)
		const result = calculateUserStatistics({
			goalMinutes,
			now: today,
			userHistory: [
				session(today, goalMs / 2),
				session(yesterday, goalMs)
			]
		})
		expect(result.userSteak).toBe(1)
	})

	it('treats exact goal minutes as met (>=)', () => {
		const today = new Date(2026, 10, 13, 18, 0, 0)
		const result = calculateUserStatistics({
			goalMinutes,
			now: today,
			userHistory: [session(today, goalMs)]
		})
		expect(result.userSteak).toBe(1)
		expect(
			result.progressByCurrentWeek.find(d => d.isCurrentDay)?.dayProgress
		).toBe(100)
	})
})
