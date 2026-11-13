import { Module } from '@nestjs/common'
import { PrismaService } from '../utils/services/prisma.service.js'
import { ReadingController } from './reading.controller.js'
import { ReadingService } from './reading.service.js'

@Module({
	controllers: [ReadingController],
	providers: [ReadingService, PrismaService]
})
export class ReadingModule {}
