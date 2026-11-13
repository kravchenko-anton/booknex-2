import { Auth } from '../auth/decorators/auth.decorator.js'
import { CurrentUser } from '../auth/decorators/user.decorator.js'
import { Body, Controller, Param, Post } from '@nestjs/common'
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger'
import { ImpressionDto } from './impression.dto.js'
import { ImpressionService } from './impression.service.js'

@ApiBearerAuth()
@Controller('impression')
@ApiTags('💬 Impression')
export class ImpressionController {
	constructor(private readonly impressionService: ImpressionService) {}

	@Auth()
	@Post('/impression/:slug')
	@ApiBody({ type: ImpressionDto })
	create(
		@CurrentUser('id') userId: string,
		@Param('slug') slug: string,
		@Body() dto: ImpressionDto
	) {
		return this.impressionService.create(userId, slug, dto)
	}
}
