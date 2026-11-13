import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'
import { UserService } from '../user/user.service.js'
import { getJwtConfig } from '../utils/config/jwt.config.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { AuthController } from './auth.controller.js'
import { AuthService } from './auth.service.js'
import { AppleTokenService } from './apple-token.service.js'
import { JwtStrategy } from './strategy/jwt.stategy.js'

@Module({
	controllers: [AuthController],
	providers: [
		AuthService,
		AppleTokenService,
		PrismaService,
		JwtStrategy,
		UserService,
		ConfigService
	],
	imports: [
		ConfigModule,
		JwtModule.registerAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: getJwtConfig
		})
	]
})
export class AuthModule {}
