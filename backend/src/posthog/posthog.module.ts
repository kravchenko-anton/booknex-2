import { Global, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { PosthogService } from './posthog.service.js'

@Global()
@Module({
	imports: [ConfigModule],
	providers: [PosthogService],
	exports: [PosthogService]
})
export class PosthogModule {}
