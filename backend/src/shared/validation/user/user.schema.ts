import { z } from 'zod'
import { ShortBookSchema } from '../book/book.schema.js'
import { ShortGenreSchema } from '../genre/short-genre.schema.js'
import { BaseCatalogSchema } from '../index.js'

export const UserSchema = z.object({
	id: z.string(),
	createdAt: z.date(),
	email: z.string().email(),
	socialId: z.string().nullable().optional(),
	picture: z.string(),
	fullName: z.string(),
	location: z.string()
})
export const CatalogUserOutputSchema = z
	.object({
		id: z.string(),
		email: z.string(),
		selectedGenres: z.array(ShortGenreSchema),
		statistics: z.array(
			z.object({
				endDate: z.date(),
				progressDelta: z.number(),
				readingTimeMs: z.number()
			})
		),
		_count: z
			.object({
				savedBooks: z.number(),
				finishedBooks: z.number(),
				readingBooks: z.number()
			})
			.strict()
	})
	.merge(UserSchema)

export const UserCatalogOutputSchema = z
	.object({
		data: z.array(CatalogUserOutputSchema)
	})
	.merge(BaseCatalogSchema)

export const UserLibraryOutputSchema = z.object({
	readingBooks: z.array(
		ShortBookSchema.merge(
			z.object({
				readingHistory: z
					.object({
						progress: z.number(),
						scrollPosition: z.number()
					})
					.nullable()
			})
		)
	),
	finishedBooks: z.array(ShortBookSchema),
	savedBooks: z.array(ShortBookSchema)
})

export const HistorySchema = z.object({
	clientSessionId: z.string(),
	startDate: z.date(),
	endDate: z.date(),
	startProgress: z.number(),

	endProgress: z.number(),
	progressDelta: z.number(),
	readingTimeMs: z.number(),
	focusTimeMs: z.number().optional(),
	totalTimeMs: z.number().optional(),
	scrollPosition: z.number(),
	bookId: z.string()
})

export const FocusPeriodStatsSchema = z.object({
	focusTimeMs: z.number(),
	totalTimeMs: z.number(),
	focusPercentage: z.number()
})

export const FocusStatsSummarySchema = z.object({
	today: FocusPeriodStatsSchema,
	week: FocusPeriodStatsSchema,
	allTime: FocusPeriodStatsSchema
})

export const UserStatisticsSchema = z.object({
	progressByCurrentWeek: z.array(
		z.object({
			day: z.string(),
			isCurrentDay: z.boolean(),
			readingTimeMs: z.number(),
			focusTimeMs: z.number().optional(),
			totalTimeMs: z.number().optional(),
			dayProgress: z.number()
		})
	),
	pepTalk: z.string(),
	goalMinutes: z.number(),
	userSteak: z.number(),
	focusStats: FocusStatsSummarySchema.optional()
})

export const PrivacySettingsSchema = z.object({
	trackingEnabled: z.boolean()
})

export const UpdateTrackingSchema = z.object({
	trackingEnabled: z.boolean()
})

export const DeleteAccountSchema = z.object({
	/** Fresh Sign in with Apple authorization code, used to revoke the Apple grant. */
	authorizationCode: z.string().optional()
})

export const DeleteAccountOutputSchema = z.object({
	deleted: z.boolean(),
	appleTokenRevoked: z.boolean()
})
