import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Patch,
	Post,
	Query
} from '@nestjs/common'
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger'
import { Auth } from '../auth/decorators/auth.decorator.js'
import { CurrentUser } from '../auth/decorators/user.decorator.js'
import {
	DeleteAccountDto,
	DeleteAccountOutput,
	PrivacySettingsOutput,
	ReadingHistory,
	UpdateTrackingDto,
	UserCatalogOutput,
	UserLibraryOutput,
	UserStatistics
} from './user.dto.js'
import { UserService } from './user.service.js'

@ApiBearerAuth()
@Controller('user')
@ApiTags('👤 user')
export class UserController {
	constructor(private readonly usersService: UserService) {}

	@Auth()
	@Post('/library')
	@ApiOkResponse({ type: UserLibraryOutput })
	@ApiBody({ type: [ReadingHistory] })
	async library(
		@CurrentUser('id') userId: string,

		@Body() dto: ReadingHistory[]
	): Promise<UserLibraryOutput> {
		await this.usersService.syncHistory(dto, userId)
		return this.usersService.library(userId)
	}

	@Auth()
	@Post('/sync-history')
	@ApiBody({ type: [ReadingHistory] })
	async syncHistory(
		@CurrentUser('id') userId: string,
		@Body() dto: ReadingHistory[]
	) {
		await this.usersService.syncHistory(dto, userId)
	}

	@Auth()
	@Post('/statistics')
	@ApiBody({ type: [ReadingHistory] })
	@ApiOkResponse({ type: UserStatistics })
	async statistics(
		@CurrentUser('id') userId: string,
		@Body() dto: ReadingHistory[]
	): Promise<UserStatistics> {
		await this.usersService.syncHistory(dto, userId)
		return this.usersService.userStatistics(userId)
	}

	@Auth()
	@Patch('/adjust-goal')
	async adjustGoal(
		@CurrentUser('id') userId: string,
		@Query('goal') goal: number
	) {
		return this.usersService.adjustGoal(userId, Number(goal) || 0)
	}

	@Auth()
	@Patch('/start-reading/:slug')
	async startReading(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string
	) {
		return this.usersService.startReading(userId, slug)
	}

	@Auth()
	@Patch('/finish-reading/:slug')
	async finishReading(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string
	) {
		return this.usersService.finishReading(userId, slug)
	}

	@Auth()
	@Patch('/remove-from-library/:slug')
	async removeFromLibrary(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string
	) {
		return this.usersService.removeFromLibrary(userId, slug)
	}

	@Auth()
	@Patch('/toggle-save/:slug')
	@ApiOkResponse({ type: Boolean })
	async toggleSave(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string
	) {
		return this.usersService.toggleSave(userId, slug)
	}

	@Auth()
	@Get('/is-saved/:slug')
	@ApiOkResponse({ type: Boolean })
	async isSaved(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string
	) {
		return this.usersService.isSaved(userId, slug)
	}

	@Auth()
	@Get('/privacy')
	@ApiOkResponse({ type: PrivacySettingsOutput })
	async getPrivacy(
		@CurrentUser('id') userId: string
	): Promise<PrivacySettingsOutput> {
		return this.usersService.getPrivacy(userId)
	}

	@Auth()
	@Patch('/tracking')
	@ApiBody({ type: UpdateTrackingDto })
	@ApiOkResponse({ type: PrivacySettingsOutput })
	async updateTracking(
		@CurrentUser('id') userId: string,
		@Body() dto: UpdateTrackingDto
	): Promise<PrivacySettingsOutput> {
		return this.usersService.updateTracking(userId, dto.trackingEnabled)
	}

	@Auth()
	@Post('/delete-account')
	@HttpCode(200)
	@ApiBody({ type: DeleteAccountDto, required: false })
	@ApiOkResponse({ type: DeleteAccountOutput })
	async deleteAccount(
		@CurrentUser('id') userId: string,
		@Body() dto: DeleteAccountDto
	): Promise<DeleteAccountOutput> {
		return this.usersService.deleteAccount(userId, dto?.authorizationCode)
	}

	// admin
	@Auth('admin')
	@Get('admin/catalog')
	@ApiOkResponse({ type: UserCatalogOutput })
	async catalog(
		@Query('searchTerm') searchTerm: string,
		@Query('cursor') cursor: number
	): Promise<UserCatalogOutput> {
		return this.usersService.catalog(searchTerm || '', cursor)
	}

	@Auth('admin')
	@Delete('admin/remove/:id')
	async remove(@Param('id') id: string) {
		return this.usersService.remove(id)
	}
}
