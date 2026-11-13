import { Controller, Get, Param } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger'
import { Auth } from '../auth/decorators/auth.decorator.js'
import { FindOneGenreOutput, ShortGenre } from './genre.dto.js'

import { GenreService } from './genre.service.js'

@ApiTags('🔖 genre')
@ApiBearerAuth()
@Controller('genre')
export class GenreController {
	constructor(private readonly genreService: GenreService) {}

	@Get()
	@ApiOkResponse({ type: [ShortGenre] })
	async catalog(): Promise<ShortGenre[]> {
		return this.genreService.catalog()
	}

	@Auth()
	@Get('/by-id/:slug')
	@ApiOkResponse({ type: FindOneGenreOutput })
	async byId(@Param('slug') genreId: string): Promise<FindOneGenreOutput> {
		return this.genreService.byId(genreId)
	}
}
