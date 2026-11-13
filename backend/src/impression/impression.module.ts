import { Module } from '@nestjs/common'
import { PrismaService } from '../utils/services/prisma.service.js'
import { ImpressionController } from './impression.controller.js'
import { ImpressionService } from './impression.service.js'

@Module({
	controllers: [ImpressionController],
	providers: [ImpressionService, PrismaService]
})
export class ImpressionModule {}
