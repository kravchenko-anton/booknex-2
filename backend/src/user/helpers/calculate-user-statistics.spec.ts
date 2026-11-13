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
	describe('focus stats & focus-only goal calculation', () => {
		const fixedNow = new Date(2026, 10, 12, 12, 0, 0) // Thursday local time
		const sameDayStart = new Date(2026, 10, 12, 9, 0, 0)
		const earlierThisWeekStart = new Date(2026, 10, 10, 9, 0, 0)
		const previousWeekStart = new Date(2026, 10, 3, 9, 0, 0)

		it('counts only focusTimeMs toward daily goals and streak, ignoring unfocused time', () => {
			const res = calculateUserStatistics({
				goalMinutes: 10,
				now: fixedNow,
				userHistory: [
					{
						id: 'unfocused-only',
						startDate: sameDayStart,
						endDate: new Date(sameDayStart.getTime() + 15 * 60_000),
						readingTimeMs: 15 * 60_000, // even if readingTimeMs is high, focus telemetry says 0 focus
						focusTimeMs: 0,
						totalTimeMs: 15 * 60_000,
						progressDelta: 0
					}
				]
			})

			const todayEntry = res.progressByCurrentWeek.find(d => d.isCurrentDay)
			expect(todayEntry?.readingTimeMs).toBe(0)
			expect(todayEntry?.dayProgress).toBe(0)
			expect(res.userSteak).toBe(0)
			expect(res.focusStats).toEqual({
				today: { focusTimeMs: 0, totalTimeMs: 15 * 60_000, focusPercentage: 0 },
				week: { focusTimeMs: 0, totalTimeMs: 15 * 60_000, focusPercentage: 0 },
				allTime: { focusTimeMs: 0, totalTimeMs: 15 * 60_000, focusPercentage: 0 }
			})
		})

		it('aggregates focus ratio across today, week, and allTime and counts focus goal toward streak', () => {
			const res = calculateUserStatistics({
				goalMinutes: 10,
				now: fixedNow,
				userHistory: [
					{
						id: 'today-session',
						startDate: sameDayStart,
						endDate: new Date(sameDayStart.getTime() + 20 * 60_000),
						readingTimeMs: 12 * 60_000,
						focusTimeMs: 12 * 60_000,
						totalTimeMs: 20 * 60_000,
						progressDelta: 10
					},
					{
						id: 'earlier-week',
						startDate: earlierThisWeekStart,
						endDate: new Date(earlierThisWeekStart.getTime() + 10 * 60_000),
						readingTimeMs: 5 * 60_000,
						focusTimeMs: 5 * 60_000,
						totalTimeMs: 10 * 60_000,
						progressDelta: 4
					},
					{
						id: 'prev-week',
						startDate: previousWeekStart,
						endDate: new Date(previousWeekStart.getTime() + 30 * 60_000),
						readingTimeMs: 13 * 60_000,
						focusTimeMs: 13 * 60_000,
						totalTimeMs: 30 * 60_000,
						progressDelta: 15
					}
				]
			})

			const todayEntry = res.progressByCurrentWeek.find(d => d.isCurrentDay)
			expect(todayEntry?.readingTimeMs).toBe(12 * 60_000)
			expect(todayEntry?.focusTimeMs).toBe(12 * 60_000)
			expect(todayEntry?.totalTimeMs).toBe(20 * 60_000)
			expect(todayEntry?.dayProgress).toBe(100)
			expect(res.userSteak).toBe(1)
			expect(res.focusStats).toEqual({
				today: {
					focusTimeMs: 12 * 60_000,
					totalTimeMs: 20 * 60_000,
					focusPercentage: 60
				},
				week: {
					focusTimeMs: 17 * 60_000,
					totalTimeMs: 30 * 60_000,
					focusPercentage: 57
				},
				allTime: {
					focusTimeMs: 30 * 60_000,
					totalTimeMs: 60 * 60_000,
					focusPercentage: 50
				}
			})
		})

		it('preserves legacy rows (focusTimeMs=0, totalTimeMs=0) for goals without skewing focus %', () => {
			const res = calculateUserStatistics({
				goalMinutes: 10,
				now: fixedNow,
				userHistory: [
					{
						id: 'legacy-session',
						startDate: sameDayStart,
						endDate: new Date(sameDayStart.getTime() + 10 * 60_000),
						readingTimeMs: 10 * 60_000,
						focusTimeMs: 0,
						totalTimeMs: 0,
						progressDelta: 8
					},
					{
						id: 'new-session',
						startDate: earlierThisWeekStart,
						endDate: new Date(earlierThisWeekStart.getTime() + 10 * 60_000),
						readingTimeMs: 4 * 60_000,
						focusTimeMs: 4 * 60_000,
						totalTimeMs: 10 * 60_000,
						progressDelta: 3
					}
				]
			})

			const todayEntry = res.progressByCurrentWeek.find(d => d.isCurrentDay)
			expect(todayEntry?.readingTimeMs).toBe(10 * 60_000)
			expect(todayEntry?.dayProgress).toBe(100)
			expect(res.userSteak).toBe(1)
			expect(res.focusStats).toEqual({
				today: { focusTimeMs: 0, totalTimeMs: 0, focusPercentage: 0 },
				week: {
					focusTimeMs: 4 * 60_000,
					totalTimeMs: 10 * 60_000,
					focusPercentage: 40
				},
				allTime: {
					focusTimeMs: 4 * 60_000,
					totalTimeMs: 10 * 60_000,
					focusPercentage: 40
				}
			})
		})
	})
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

	it('updates pepTalk immediately after completing day 1 and follows streak progression', () => {
		const today = new Date(2026, 10, 13, 18, 0, 0)
		const streakPepTalk = (streakDays: number) => {
			const userHistory = Array.from({ length: streakDays }, (_, index) => {
				const day = new Date(
					today.getFullYear(),
					today.getMonth(),
					today.getDate() - index,
					12,
					0,
					0
				)
				return session(day, goalMs)
			})
			return calculateUserStatistics({ goalMinutes, now: today, userHistory })
		}

		expect(streakPepTalk(0).pepTalk).toBe(
			"You read less than my cat. And I don't have a cat."
		)
		expect(streakPepTalk(1).pepTalk).toBe(
			'Not bad, not bad. Off to a great start!'
		)
		expect(streakPepTalk(2).pepTalk).toBe(
			'Not bad, not bad. Off to a great start!'
		)
		expect(streakPepTalk(3).pepTalk).toBe(
			'Now we are talking. Keep the streak alive!'
		)
		expect(streakPepTalk(5).pepTalk).toBe(
			'You are on the right track. Keep the pages turning!'
		)
		expect(streakPepTalk(10).pepTalk).toBe(
			'If there was a reward for reading, you would get it.'
		)
	})
})
