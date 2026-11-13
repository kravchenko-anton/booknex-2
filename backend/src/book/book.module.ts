import { Module } from '@nestjs/common'
import { StorageService } from '../storage/storage.service.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { BookController } from './book.controller.js'
import { BookService } from './book.service.js'

@Module({
	controllers: [BookController],
	providers: [BookService, PrismaService, StorageService],
	exports: [BookService]
})
export class BookModule {}
