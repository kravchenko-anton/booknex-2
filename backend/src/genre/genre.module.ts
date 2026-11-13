import { Module } from '@nestjs/common'
import { PrismaService } from '../utils/services/prisma.service.js'

import { GenreController } from './genre.controller.js'
import { GenreService } from './genre.service.js'

@Module({
	controllers: [GenreController],
	providers: [GenreService, PrismaService],
	exports: [GenreService]
})
export class GenreModule {}
