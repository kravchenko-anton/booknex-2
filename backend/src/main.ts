import { existsSync, mkdirSync } from 'node:fs'
import { ZodValidationPipe } from './utils/validation/zod.js'
import { HttpAdapterHost, NestFactory } from '@nestjs/core'
import { NestExpressApplication } from '@nestjs/platform-express'
import * as Sentry from '@sentry/node'
import express from 'express'
import helmet from 'helmet'
import { OpenApiNestFactory } from 'nest-openapi-tools'
import { PrismaClientExceptionFilter } from './utils/common/prisma-exception.filter.js'
import { AppModule } from './app.module.js'
import { HttpExceptionFilter } from './utils/common/http-exception.filter.js'
import { SentryFilter } from './utils/common/sentry.js'
import {
	openApiConfig,
	typesGeneratorConfig
} from './utils/config/open-api.config.js'

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule)
	const { httpAdapter } = app.get(HttpAdapterHost)

	const storagePath = process.env.STORAGE_PATH
	if (storagePath) {
		if (!existsSync(storagePath)) {
			mkdirSync(storagePath, { recursive: true })
		}
		app.use('/files', express.static(storagePath))
	}
	app.useGlobalFilters(new HttpExceptionFilter())
	app.enableCors({})
	app.use(helmet())
	app.useGlobalPipes(new ZodValidationPipe())
	await OpenApiNestFactory.configure(app, openApiConfig, typesGeneratorConfig)
	Sentry.init({
		dsn: process.env.SENTRY_DSN,
		environment: process.env.NODE_ENV || 'development',
		tracesSampleRate: 1,

		// Set sampling rate for profiling
		// This is relative to tracesSampleRate
		profileSessionSampleRate: 1
	}) // Sentry configuration
	app.useGlobalFilters(new SentryFilter(httpAdapter))
	app.useGlobalFilters(new PrismaClientExceptionFilter(httpAdapter))

	await app.listen(process.env.PORT || 3000)
}

// run yarn add sharp --ignore-engines
// eslint-disable-next-line unicorn/prefer-top-level-await
bootstrap()
