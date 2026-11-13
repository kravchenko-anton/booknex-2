import { calculateUserStatistics } from './helpers/calculate-user-statistics.js'
import type { ReadingHistory } from './user.dto.js'
import {
	userCatalogFields,
	userFinishReadingBookFields,
	userLibraryFields,
	userRemoveFromLibraryFields,
	userStartReadingBookFields,
	userToggleSaveFields
} from './user.fields.js'
import { statisticReduce } from '../utils/services/statisticReduce.service.js'
import { HttpStatus, Injectable, Optional } from '@nestjs/common'
import { PosthogService } from '../posthog/posthog.service.js'
import { suppressTrackingInContext } from '../posthog/tracking-context.js'
import { StorageService } from '../storage/storage.service.js'
import { AppleTokenService } from '../auth/apple-token.service.js'
import type { Prisma } from '../generated/prisma/client.js'
import { createRequire } from 'node:module'
import dayjs from 'dayjs'

const require = createRequire(import.meta.url)
dayjs.extend(require('dayjs/plugin/utc'))
import { globalErrors } from '../shared/errors.js'
import { slugSelect } from '../utils/common/return.default.object.js'
import { resolveBookIds } from '../utils/helpers/resolve-book-id.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { returnUserObject } from './return.user.object.js'

@Injectable()
export class UserService {
	constructor(
		private readonly prisma: PrismaService,
		@Optional() private readonly posthog?: PosthogService,
		@Optional() private readonly storage?: StorageService,
		@Optional() private readonly appleTokens?: AppleTokenService
	) {}

	async getUserById(id: string, selectObject: Prisma.UserSelect = {}) {
		const user = await this.prisma.user.findUnique({
			where: { id },
			select: {
				...returnUserObject,
				...selectObject
			}
		})
		if (!user) {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		}
		return user
	}

	private clampProgressValue(value: number) {
		const numeric = Number(value)
		if (!Number.isFinite(numeric)) return 0
		return Math.min(100, Math.max(0, numeric))
	}

	private toNonNegativeInt(value: number) {
		const numeric = Number(value)
		if (!Number.isFinite(numeric)) return 0
		return Math.max(0, Math.round(numeric))
	}

	async syncHistory(dto: ReadingHistory[], userId: string) {
		if (dto.length === 0) return
		const bookIdMap = await resolveBookIds(
			this.prisma,
			dto.map(history => history.bookId)
		)
		const rows = dto.flatMap(history => {
			const bookId = bookIdMap.get(history.bookId)
			const startParsed = dayjs(history.startDate).utc()
			const endParsed = dayjs(history.endDate).utc()
			if (
				!bookId ||
				!history.clientSessionId ||
				!startParsed.isValid() ||
				!endParsed.isValid()
			) {
				return []
			}
			const progressDelta = Number(history.progressDelta)
			const focusTimeMs = this.toNonNegativeInt(
				history.focusTimeMs ?? history.readingTimeMs
			)
			const totalTimeMs = Math.max(
				focusTimeMs,
				this.toNonNegativeInt(history.totalTimeMs ?? history.readingTimeMs)
			)
			return [
				{
					clientSessionId: history.clientSessionId,
					readingTimeMs: focusTimeMs,
					focusTimeMs,
					totalTimeMs,
					endDate: endParsed.toDate(),
					progressDelta: Number.isFinite(progressDelta) ? progressDelta : 0,
					startProgress: this.clampProgressValue(history.startProgress),
					endProgress: this.clampProgressValue(history.endProgress),
					scrollPosition: this.toNonNegativeInt(history.scrollPosition),
					startDate: startParsed.toDate(),
					userId,
					bookId
				}
			]
		})
		if (rows.length === 0) return
		await this.prisma.$transaction(
			rows.map(row =>
				this.prisma.readingHistory.upsert({
					where: { clientSessionId: row.clientSessionId },
					create: row,
					update: {
						readingTimeMs: row.readingTimeMs,
						focusTimeMs: row.focusTimeMs,
						totalTimeMs: row.totalTimeMs,
						endDate: row.endDate,
						endProgress: row.endProgress,
						progressDelta: row.progressDelta,
						scrollPosition: row.scrollPosition,
						startProgress: row.startProgress
					}
				})
			)
		)

		const totalDurationMs = rows.reduce((sum, row) => sum + row.totalTimeMs, 0)
		const totalFocusMs = rows.reduce((sum, row) => sum + row.focusTimeMs, 0)
		const latestEndDate = rows.reduce(
			(latest, row) =>
				row.endDate.getTime() > latest.getTime() ? row.endDate : latest,
			rows[0].endDate
		)
		this.posthog?.setPersonProperties(undefined, {
			last_reading_at: latestEndDate.toISOString()
		})
		this.posthog?.capture({
			event: 'reading_history_synced',
			properties: {
				sessions_count: rows.length,
				books_count: new Set(rows.map(row => row.bookId)).size,
				total_time_ms: totalDurationMs,
				focus_time_ms: totalFocusMs,
				passive_time_ms: Math.max(0, totalDurationMs - totalFocusMs),
				focus_percentage:
					totalDurationMs > 0
						? Math.min(100, Math.round((totalFocusMs / totalDurationMs) * 100))
						: 0
			}
		})
	}

	async adjustGoal(userId: string, goal: number) {
		if (goal % 10 !== 0 || goal < 10 || goal > 180)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const updatedUser = await this.prisma.user.update({
			where: { id: userId },
			data: {
				goalMinutes: goal
			},
			select: {
				email: true
			}
		})
		this.posthog?.setPersonProperties(updatedUser.email, {
			goal_minutes: goal
		})
		this.posthog?.capture({
			distinctId: updatedUser.email,
			event: 'daily_goal_updated_server',
			properties: {
				goal_minutes: goal
			}
		})
	}
	async userStatistics(userId: string) {
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: {
				goalMinutes: true
			}
		})
		if (!user)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const userHistory = await this.prisma.readingHistory.findMany({
			where: { userId },
			select: {
				id: true,
				endDate: true,
				progressDelta: true,
				readingTimeMs: true,
				focusTimeMs: true,
				totalTimeMs: true,
				startDate: true
			}
		})
		const { userSteak, progressByCurrentWeek, pepTalk } =
			calculateUserStatistics({ userHistory, goalMinutes: user.goalMinutes })

		return {
			userSteak,
			pepTalk,
			progressByCurrentWeek,
			goalMinutes: user.goalMinutes
		}
	}

	async library(userId: string) {
		const library = await this.prisma.user.findUnique(userLibraryFields(userId))
		if (!library)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const { readingBooks, finishedBooks, savedBooks } = library
		return {
			readingBooks: readingBooks
				.map(book => {
					const latestHistory = book.readingHistory[0] ?? null
					return {
						...book,
						readingHistory: {
							scrollPosition: latestHistory?.scrollPosition ?? 0,
							endDate: latestHistory?.endDate,
							progress: latestHistory?.endProgress ?? 0
						}
					}
				})
				.sort(
					(a, b) =>
						(b.readingHistory?.endDate?.getTime() ?? 0) -
						(a.readingHistory?.endDate?.getTime() ?? 0)
				),
			finishedBooks,
			savedBooks
		}
	}

	async catalog(searchTerm: string, page: number) {
		const perPage = 20
		const data = await this.prisma.user.findMany(
			userCatalogFields({ page, perPage, searchTerm })
		)
		const userCount = await this.prisma.user.count()
		return {
			data: data.map(({ readingHistory, ...user }) => ({
				...user,
				statistics: statisticReduce({
					statistics: readingHistory.map(({ book, ...history }) => ({
						...history,
						pagesCount: book.pagesCount
					})),
					initialDate: user.createdAt
				})
			})),
			canLoadMore: page < Math.floor(userCount / perPage),
			totalPages: Math.floor(userCount / perPage)
		}
	}

	async remove(id: string) {
		await this.deleteAccount(id)
	}

	/** Returns the user's analytics & tracking preference. */
	async getPrivacy(userId: string) {
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: { trackingEnabled: true }
		})
		if (!user)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		return { trackingEnabled: user.trackingEnabled }
	}

	/**
	 * Enables or disables all user-linked analytics and error tracking.
	 * When disabled, the backend stops sending PostHog events, person
	 * properties and Sentry reports for this user.
	 */
	async updateTracking(userId: string, trackingEnabled: boolean) {
		const user = await this.prisma.user.update({
			where: { id: userId },
			data: { trackingEnabled },
			select: { email: true, trackingEnabled: true }
		})
		this.posthog?.setUserTrackingPreference(user.email, trackingEnabled)
		if (!trackingEnabled) suppressTrackingInContext()
		return { trackingEnabled: user.trackingEnabled }
	}

	/**
	 * Permanently deletes the account and everything linked to it:
	 * reading history, highlights, impressions, private uploaded books
	 * (database rows and files) and the Sign in with Apple grant.
	 * Apple revocation failures never block deletion.
	 */
	async deleteAccount(userId: string, authorizationCode?: string) {
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: {
				id: true,
				email: true,
				authType: true,
				appleRefreshToken: true,
				ownedBooks: { select: { id: true, ebook: true, picture: true } }
			}
		})
		if (!user)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)

		this.posthog?.setUserTrackingPreference(user.email, false)
		suppressTrackingInContext()

		const appleTokenRevoked =
			user.authType === 'apple' || user.appleRefreshToken || authorizationCode
				? ((await this.appleTokens?.revokeUserGrant({
						refreshToken: user.appleRefreshToken,
						authorizationCode
					})) ?? false)
				: false

		const ownedBookIds = user.ownedBooks.map(book => book.id)
		await this.prisma.$transaction([
			this.prisma.readingHistory.deleteMany({
				where: { OR: [{ userId }, { bookId: { in: ownedBookIds } }] }
			}),
			this.prisma.reaction.deleteMany({
				where: { OR: [{ userId }, { bookId: { in: ownedBookIds } }] }
			}),
			this.prisma.impression.deleteMany({
				where: { OR: [{ userId }, { bookId: { in: ownedBookIds } }] }
			}),
			this.prisma.book.deleteMany({ where: { id: { in: ownedBookIds } } }),
			this.prisma.user.delete({ where: { id: userId } })
		])

		await this.removeUnreferencedFiles(
			user.ownedBooks.flatMap(book => [book.ebook, book.picture])
		)

		return { deleted: true, appleTokenRevoked }
	}

	/** Deletes uploaded files that no remaining book or author references. */
	private async removeUnreferencedFiles(files: (string | null)[]) {
		if (!this.storage) return
		const candidates = [...new Set(files.filter((f): f is string => !!f))]
		for (const file of candidates) {
			const [bookRefs, authorRefs] = await Promise.all([
				this.prisma.book.count({
					where: { OR: [{ ebook: file }, { picture: file }] }
				}),
				this.prisma.author.count({ where: { picture: file } })
			])
			if (bookRefs === 0 && authorRefs === 0) await this.storage.remove(file)
		}
	}

	async startReading(userId: string, slug: string) {
		await this.checkBookExist(slug, userId)
		const user = await this.getUserById(userId, {
			readingBooks: slugSelect,
			finishedBooks: slugSelect
		})

		const isReadingExist = user.readingBooks.some(book => book.slug === slug)
		if (isReadingExist) return

		await this.prisma.user.update({
			where: { id: user.id },
			data: userStartReadingBookFields(slug)
		})

		this.posthog?.setPersonProperties(user.email, {
			has_read_book: true
		})
		this.posthog?.capture({
			distinctId: user.email,
			event: 'book_started_server',
			properties: {
				book_slug: slug
			}
		})
	}
	async removeFromLibrary(userId: string, slug: string) {
		const book = await this.checkBookExist(slug, userId)
		if (book.ownerId === userId) {
			const files = await this.prisma.book.findUnique({
				where: { id: book.id },
				select: { ebook: true, picture: true }
			})
			await this.prisma.$transaction([
				this.prisma.readingHistory.deleteMany({ where: { bookId: book.id } }),
				this.prisma.reaction.deleteMany({ where: { bookId: book.id } }),
				this.prisma.impression.deleteMany({ where: { bookId: book.id } }),
				this.prisma.book.delete({ where: { id: book.id } })
			])
			await this.removeUnreferencedFiles([
				files?.ebook ?? null,
				files?.picture ?? null
			])
			this.posthog?.capture({
				event: 'book_removed_from_library_server',
				properties: {
					book_slug: slug,
					deleted_uploaded_book: true
				}
			})
			return
		}
		const user = await this.getUserById(userId, {
			readingBooks: slugSelect,
			finishedBooks: slugSelect,
			savedBooks: slugSelect
		})

		await this.prisma.user.update({
			where: { id: user.id },
			data: userRemoveFromLibraryFields(slug)
		})

		this.posthog?.capture({
			distinctId: user.email,
			event: 'book_removed_from_library_server',
			properties: {
				book_slug: slug,
				deleted_uploaded_book: false
			}
		})
	}

	async finishReading(userId: string, slug: string) {
		await this.checkBookExist(slug, userId)
		const user = await this.getUserById(userId, {
			readingBooks: slugSelect
		})
		const isReadingExist = user.readingBooks.some(book => book.slug === slug)
		if (!isReadingExist) return

		await this.prisma.user.update({
			where: { id: user.id },
			data: userFinishReadingBookFields(slug)
		})

		this.posthog?.setPersonProperties(user.email, {
			has_read_book: true,
			has_finished_book: true
		})
		this.posthog?.capture({
			distinctId: user.email,
			event: 'book_finished_server',
			properties: {
				book_slug: slug
			}
		})
	}

	async toggleSave(userId: string, slug: string) {
		await this.checkBookExist(slug, userId)
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: {
				id: true,
				email: true,
				savedBooks: slugSelect
			}
		})
		if (!user)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		const isSavedExist = user.savedBooks.some(book => book.slug === slug)

		await this.prisma.user.update({
			where: { id: user.id },
			data: userToggleSaveFields({
				slug,
				isSavedExist
			})
		})

		const saved = !isSavedExist
		this.posthog?.capture({
			distinctId: user.email,
			event: 'book_saved_toggled_server',
			properties: {
				book_slug: slug,
				saved
			}
		})

		return saved
	}

	private async checkBookExist(slug: string, userId: string) {
		const book = await this.prisma.book.findFirst({
			where: {
				slug,
				OR: [{ isPublic: true }, { ownerId: userId }]
			},
			select: {
				id: true,
				title: true,
				ownerId: true
			}
		})
		if (!book)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		return book
	}

	public async isSaved(userId: string, slug: string) {
		await this.checkBookExist(slug, userId)
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: {
				id: true,
				savedBooks: slugSelect
			}
		})
		if (!user)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		return user.savedBooks.some(book => book.slug === slug)
	}
}
