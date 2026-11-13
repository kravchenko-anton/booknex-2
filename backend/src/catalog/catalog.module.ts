import { Module } from '@nestjs/common'
import { GenreService } from '../genre/genre.service.js'
import { RecommendationService } from '../recommendation/recommendation.service.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { CatalogController } from './catalog.controller.js'
import { CatalogService } from './catalog.service.js'

@Module({
	controllers: [CatalogController],
	providers: [
		CatalogService,
		PrismaService,
		GenreService,
		RecommendationService
	]
})
export class CatalogModule {}
