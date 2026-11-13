import { createZodDto } from '../utils/validation/zod.js'
import { extendZodWithOpenApi } from '@anatine/zod-openapi'
import {
	DeleteAccountOutputSchema,
	DeleteAccountSchema,
	HistorySchema,
	PrivacySettingsSchema,
	UpdateTrackingSchema,
	UserCatalogOutputSchema,
	UserLibraryOutputSchema,
	UserSchema,
	UserStatisticsSchema
} from '../shared/validation/user/user.schema.js'
import { z } from 'zod'

extendZodWithOpenApi(z)

export class User extends createZodDto(UserSchema) {}

export class ReadingHistory extends createZodDto(HistorySchema) {}
export class UserStatistics extends createZodDto(UserStatisticsSchema) {}
export class UserCatalogOutput extends createZodDto(UserCatalogOutputSchema) {}

export class UserLibraryOutput extends createZodDto(UserLibraryOutputSchema) {}

export class PrivacySettingsOutput extends createZodDto(PrivacySettingsSchema) {}
export class UpdateTrackingDto extends createZodDto(UpdateTrackingSchema) {}
export class DeleteAccountDto extends createZodDto(DeleteAccountSchema) {}
export class DeleteAccountOutput extends createZodDto(
	DeleteAccountOutputSchema
) {}
