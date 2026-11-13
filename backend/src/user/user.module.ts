import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { PrismaService } from '../utils/services/prisma.service.js'
import { UserController } from './user.controller.js'
import { UserService } from './user.service.js'

@Module({
	controllers: [UserController],
	providers: [UserService, PrismaService],
	exports: [UserService],
	imports: [ConfigModule]
})
export class UserModule {}
