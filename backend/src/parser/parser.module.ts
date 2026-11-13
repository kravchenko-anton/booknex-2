import { Module } from '@nestjs/common'
import { PrismaService } from '../utils/services/prisma.service.js'
import { ParserController } from './parser.controller.js'
import { ParserService } from './parser.service.js'

@Module({
	controllers: [ParserController],
	providers: [ParserService, PrismaService]
})
export class ParserModule {}
