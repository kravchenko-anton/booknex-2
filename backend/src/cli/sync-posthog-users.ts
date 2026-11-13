import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PostHog } from 'posthog-node'
import { PrismaClient } from '../generated/prisma/client.js'
import { calculateUserStatistics } from '../user/helpers/calculate-user-statistics.js'

const dryRun = process.argv.includes('--dry-run')
const skipEvents = process.argv.includes('--skip-events')

async function main() {
	const connectionString = process.env.DATABASE_URL
	if (!connectionString) {
		throw new Error('DATABASE_URL is required')
	}

	const apiKey = process.env.POSTHOG_API_KEY?.trim()
	const host =
		process.env.POSTHOG_HOST?.trim() || 'https://us.i.posthog.com'

	if (!dryRun && !apiKey) {
		throw new Error('POSTHOG_API_KEY is required unless --dry-run is passed')
	}

	const prisma = new PrismaClient({
		adapter: new PrismaPg({ connectionString })
	})

	const posthog =
		dryRun || !apiKey
			? null
			: new PostHog(apiKey, {
					host,
					historicalMigration: true,
					flushAt: 50,
					flushInterval: 1000
				})

	try {
		const users = await prisma.user.findMany({
			where: { trackingEnabled: true },
			orderBy: { createdAt: 'asc' },
			select: {
				id: true,
				email: true,
				createdAt: true,
				updatedAt: true,
				authType: true,
				fullName: true,
				location: true,
				role: true,
				goalMinutes: true,
				selectedGenres: {
					select: { name: true }
				},
				ownedBooks: {
					orderBy: { createdAt: 'asc' },
					select: {
						slug: true,
						title: true,
						createdAt: true,
						chapters: true,
						pagesCount: true
					}
				},
				readingBooks: {
					select: { slug: true, title: true }
				},
				finishedBooks: {
					select: { slug: true, title: true }
				},
				savedBooks: {
					select: { slug: true, title: true }
				},
				readingHistory: {
					orderBy: { endDate: 'asc' },
					select: {
						id: true,
						startDate: true,
						endDate: true,
						readingTimeMs: true,
						focusTimeMs: true,
						totalTimeMs: true,
						endProgress: true,
						progressDelta: true,
						book: {
							select: {
								slug: true,
								title: true
							}
						}
					}
				},
				impressions: {
					orderBy: { createdAt: 'asc' },
					select: {
						rating: true,
						tags: true,
						createdAt: true,
						book: {
							select: {
								slug: true,
								title: true
							}
						}
					}
				},
				_count: {
					select: {
						reactions: true
					}
				}
			}
		})

		let identifiedCount = 0
		let capturedEventsCount = 0

		for (const user of users) {
			const totalReadingMs = user.readingHistory.reduce(
				(sum, item) => sum + (item.totalTimeMs || item.readingTimeMs || 0),
				0
			)
			const totalFocusMs = user.readingHistory.reduce(
				(sum, item) => sum + (item.focusTimeMs || item.readingTimeMs || 0),
				0
			)
			const totalReadingMinutes = Math.round(totalReadingMs / 60_000)
			const focusPercentage =
				totalReadingMs > 0
					? Math.min(100, Math.round((totalFocusMs / totalReadingMs) * 100))
					: 0

			const { userSteak } = calculateUserStatistics({
				userHistory: user.readingHistory,
				goalMinutes: user.goalMinutes
			})

			const firstReadingAt = user.readingHistory[0]?.startDate
			const lastReadingAt =
				user.readingHistory[user.readingHistory.length - 1]?.endDate
			const readingDaysCount = new Set(
				user.readingHistory.map(item =>
					item.endDate.toISOString().slice(0, 10)
				)
			).size

			const hasReadBook =
				totalReadingMs > 0 ||
				user.readingBooks.length > 0 ||
				user.finishedBooks.length > 0
			const isHeavyReader =
				totalReadingMinutes >= 120 ||
				user.finishedBooks.length >= 2 ||
				userSteak >= 3

			const selectedGenres = user.selectedGenres.map(genre => genre.name)
			const currentReadingTitles = user.readingBooks
				.slice(0, 20)
				.map(book => book.title)
			const finishedBookTitles = user.finishedBooks
				.slice(0, 20)
				.map(book => book.title)
			const uploadedBookTitles = user.ownedBooks
				.slice(0, 20)
				.map(book => book.title)

			identifiedCount += 1

			if (posthog) {
				posthog.identify({
					distinctId: user.email,
					properties: {
						$set: {
							email: user.email,
							user_id: user.id,
							role: user.role,
							auth_type: user.authType,
							auth_provider: user.authType,
							location: user.location,
							goal_minutes: user.goalMinutes,
							...(user.fullName && user.fullName !== 'unknown'
								? { name: user.fullName }
								: {}),
							selected_genres: selectedGenres,
							selected_genres_count: selectedGenres.length,
							uploaded_books_count: user.ownedBooks.length,
							has_uploaded_books: user.ownedBooks.length > 0,
							uploaded_book_titles: uploadedBookTitles,
							reading_books_count: user.readingBooks.length,
							finished_books_count: user.finishedBooks.length,
							saved_books_count: user.savedBooks.length,
							current_reading_titles: currentReadingTitles,
							finished_book_titles: finishedBookTitles,
							has_read_book: hasReadBook,
							has_finished_book: user.finishedBooks.length > 0,
							total_reading_time_ms: totalReadingMs,
							total_reading_minutes: totalReadingMinutes,
							total_focus_time_ms: totalFocusMs,
							focus_percentage_all_time: focusPercentage,
							reading_sessions_count: user.readingHistory.length,
							reading_days_count: readingDaysCount,
							reactions_count: user._count.reactions,
							impressions_count: user.impressions.length,
							streak_days: userSteak,
							is_heavy_reader: isHeavyReader,
							...(lastReadingAt
								? { last_reading_at: lastReadingAt.toISOString() }
								: {}),
							backfilled_from_postgres: true
						},
						$set_once: {
							created_at: user.createdAt.toISOString(),
							initial_auth_provider: user.authType,
							...(firstReadingAt
								? { first_reading_at: firstReadingAt.toISOString() }
								: {})
						}
					}
				})

				if (!skipEvents) {
					posthog.capture({
						distinctId: user.email,
						event: 'user_registered',
						timestamp: user.createdAt,
						properties: {
							auth_type: user.authType,
							provider: user.authType,
							goal_minutes: user.goalMinutes,
							backfilled: true
						}
					})
					capturedEventsCount += 1

					for (const book of user.ownedBooks) {
						posthog.capture({
							distinctId: user.email,
							event: 'book_uploaded',
							timestamp: book.createdAt,
							properties: {
								book_slug: book.slug,
								book_title: book.title,
								chapters_count: book.chapters,
								pages_count: book.pagesCount,
								book_source: 'user_upload',
								backfilled: true
							}
						})
						capturedEventsCount += 1
					}

					for (const session of user.readingHistory) {
						const durationMs =
							session.totalTimeMs || session.readingTimeMs || 0
						const focusMs = session.focusTimeMs || session.readingTimeMs || 0
						posthog.capture({
							distinctId: user.email,
							event: 'reading_session_recorded',
							timestamp: session.endDate,
							properties: {
								book_slug: session.book.slug,
								book_title: session.book.title,
								reading_time_ms: durationMs,
								reading_time_seconds: Math.round(durationMs / 1000),
								focus_time_ms: focusMs,
								passive_time_ms: Math.max(0, durationMs - focusMs),
								used_focus_mode: focusMs > 0,
								end_progress: session.endProgress,
								progress_delta: session.progressDelta,
								backfilled: true
							}
						})
						capturedEventsCount += 1
					}

					for (const impression of user.impressions) {
						posthog.capture({
							distinctId: user.email,
							event: 'book_impression_submitted',
							timestamp: impression.createdAt,
							properties: {
								book_slug: impression.book.slug,
								book_title: impression.book.title,
								rating: impression.rating,
								tags: impression.tags,
								backfilled: true
							}
						})
						capturedEventsCount += 1
					}
				}
			}
		}

		console.log({
			dryRun,
			skipEvents,
			usersProcessed: identifiedCount,
			eventsSent: capturedEventsCount
		})
	} finally {
		if (posthog) {
			await posthog.shutdown()
		}
		await prisma.$disconnect()
	}
}

main().catch(error => {
	console.error(error)
	process.exit(1)
})
