import { StorageService } from '../../storage/storage.service.js'
import { Module } from '@nestjs/common'
import { PrismaService } from '../../utils/services/prisma.service.js'
import { EbookController } from './ebook.controller.js'
import { EbookService } from './ebook.service.js'

@Module({
	controllers: [EbookController],
	providers: [EbookService, PrismaService, StorageService]
})
export class EbookModule {}
