var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { envConfigSchema } from './utils/config/env-config.js';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { BookModule } from './book/book.module.js';
import { EbookModule } from './book/ebook/ebook.module.js';
import { CatalogModule } from './catalog/catalog.module.js';
import { GenreModule } from './genre/genre.module.js';
import { HealthModule } from './health/health.module.js';
import { ImpressionModule } from './impression/impression.module.js';
import { ParserModule } from './parser/parser.module.js';
import { ReactionModule } from './reaction/reaction.module.js';
import { RecommendationModule } from './recommendation/recommendation.module.js';
import { StorageModule } from './storage/storage.module.js';
import { UserModule } from './user/user.module.js';
import { AppLoggerMiddleware } from './utils/logger/logger.js';
import { ReadingModule } from './reading/reading.module.js';
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(AppLoggerMiddleware).forRoutes('*');
    }
};
AppModule = __decorate([
    Module({
        imports: [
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
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map