import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AppleTokenService } from '../auth/apple-token.service.js'
import { StorageModule } from '../storage/storage.module.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { UserController } from './user.controller.js'
import { UserService } from './user.service.js'

@Module({
	controllers: [UserController],
	providers: [UserService, PrismaService, AppleTokenService],
	exports: [UserService],
	imports: [ConfigModule, StorageModule]
})
export class UserModule {}
