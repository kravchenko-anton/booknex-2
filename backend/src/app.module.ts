import { envConfigSchema } from './utils/config/env-config.js'
import { CacheModule } from '@nestjs/cache-manager'
import { Module, type MiddlewareConsumer } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ThrottlerModule } from '@nestjs/throttler'
import { PrometheusModule } from '@willsoto/nestjs-prometheus'

import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { AuthModule } from './auth/auth.module.js'
import { BookModule } from './book/book.module.js'
import { EbookModule } from './book/ebook/ebook.module.js'
import { CatalogModule } from './catalog/catalog.module.js'
import { GenreModule } from './genre/genre.module.js'
import { HealthModule } from './health/health.module.js'
import { ImpressionModule } from './impression/impression.module.js'
import { ParserModule } from './parser/parser.module.js'
import { ReactionModule } from './reaction/reaction.module.js'
import { RecommendationModule } from './recommendation/recommendation.module.js'
import { StorageModule } from './storage/storage.module.js'
import { UserModule } from './user/user.module.js'
import { AppLoggerMiddleware } from './utils/logger/logger.js'
import { ReadingModule } from './reading/reading.module.js'
import { PosthogModule } from './posthog/posthog.module.js'

@Module({
	imports: [
		PosthogModule,
		UserModule,
		CatalogModule,
		ConfigModule.forRoot({
			isGlobal: true,
			validate: config => envConfigSchema.parse(config)
		}),
		GenreModule,
		BookModule,
		AuthModule,
		StorageModule,
		PrometheusModule.register({
			path: '/app-metrics'
		}),
		ParserModule,
		CacheModule.register({
			isGlobal: true,
			max: 1000,
			ttl: 60
		}),
		ThrottlerModule.forRoot([
			{
				ttl: 60,
				limit: 10
			}
		]),
		RecommendationModule,
		HealthModule,
		EbookModule,
		ReactionModule,
		ImpressionModule,
		ReadingModule
	],
	controllers: [AppController],
	providers: [AppService]
})
export class AppModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(AppLoggerMiddleware).forRoutes('*')
	}
}
