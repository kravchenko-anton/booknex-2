import { Module } from '@nestjs/common'
import { PrismaService } from '../utils/services/prisma.service.js'
import { RecommendationController } from './recommendation.controller.js'
import { RecommendationService } from './recommendation.service.js'

@Module({
	controllers: [RecommendationController],
	providers: [RecommendationService, PrismaService]
})
export class RecommendationModule {}
