import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { StorageController } from './storage.controller.js'
import { StorageService } from './storage.service.js'

@Module({
	controllers: [StorageController],
	providers: [StorageService],
	imports: [ConfigModule],
	exports: [StorageService]
})
export class StorageModule {}
