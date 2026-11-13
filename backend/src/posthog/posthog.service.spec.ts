import type { ConfigService } from '@nestjs/config'
import { describe, expect, it, vi } from 'vitest'
import type { EnvConfig } from '../utils/config/env-config.js'
import { PosthogService } from './posthog.service.js'

const createConfig = (values: Partial<Record<keyof EnvConfig, string>>) =>
	({
		get: vi.fn((key: string) => values[key as keyof EnvConfig]),
		getOrThrow: vi.fn((key: string) => values[key as keyof EnvConfig])
	}) as unknown as ConfigService<EnvConfig>

describe('PosthogService', () => {
	it('disables the PostHog client when POSTHOG_API_KEY is missing', async () => {
		const service = new PosthogService(createConfig({ NODE_ENV: 'test' }))
		expect(service.client).toBeNull()
		expect(() =>
			service.capture({ event: 'server_test_event', distinctId: 'a@b.com' })
		).not.toThrow()
		await expect(service.onModuleDestroy()).resolves.toBeUndefined()
	})

	it('identifies, captures events, and shuts down cleanly when POSTHOG_API_KEY is configured', async () => {
		const service = new PosthogService(
			createConfig({
				POSTHOG_API_KEY: 'phc_test_key',
				POSTHOG_HOST: 'https://us.i.posthog.com',
				NODE_ENV: 'production'
			})
		)

		expect(service.client).not.toBeNull()
		const identifySpy = vi
			.spyOn(service.client!, 'identify')
			.mockImplementation(() => undefined)
		const captureSpy = vi
			.spyOn(service.client!, 'capture')
			.mockImplementation(() => undefined)
		const shutdownSpy = vi
			.spyOn(service.client!, 'shutdown')
			.mockResolvedValue(undefined)

		service.identifyUser({
			distinctId: 'reader@booknex.app',
			userId: 'user-123',
			authType: 'google',
			goalMinutes: 20,
			createdAt: new Date('2026-01-15T10:00:00.000Z')
		})

		expect(identifySpy).toHaveBeenCalledWith({
			distinctId: 'reader@booknex.app',
			properties: {
				$set: {
					email: 'reader@booknex.app',
					user_id: 'user-123',
					auth_type: 'google',
					auth_provider: 'google',
					goal_minutes: 20
				},
				$set_once: {
					created_at: '2026-01-15T10:00:00.000Z',
					initial_auth_provider: 'google'
				}
			}
		})

		service.capture({
			distinctId: 'reader@booknex.app',
			event: 'book_uploaded',
			properties: { book_slug: 'my-book' }
		})

		expect(captureSpy).toHaveBeenCalledWith({
			distinctId: 'reader@booknex.app',
			event: 'book_uploaded',
			properties: {
				environment: 'production',
				book_slug: 'my-book'
			}
		})

		await service.onModuleDestroy()
		expect(shutdownSpy).toHaveBeenCalledTimes(1)
	})
})
