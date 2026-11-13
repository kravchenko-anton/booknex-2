import type { ConfigService } from '@nestjs/config'
import { describe, expect, it, vi } from 'vitest'
import type { EnvConfig } from '../utils/config/env-config.js'
import { PosthogService } from './posthog.service.js'
import {
	hasOptOutHeaders,
	isTrackingSuppressed,
	runWithTrackingContext,
	suppressTrackingInContext
} from './tracking-context.js'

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

	const createEnabledService = () => {
		const service = new PosthogService(
			createConfig({ POSTHOG_API_KEY: 'phc_test_key', NODE_ENV: 'test' })
		)
		vi.spyOn(service.client!, 'shutdown').mockResolvedValue(undefined)
		const spies = {
			identify: vi
				.spyOn(service.client!, 'identify')
				.mockImplementation(() => undefined),
			capture: vi
				.spyOn(service.client!, 'capture')
				.mockImplementation(() => undefined),
			setPersonProperties: vi
				.spyOn(service.client!, 'setPersonProperties')
				.mockImplementation(() => undefined),
			captureException: vi
				.spyOn(service.client!, 'captureException')
				.mockImplementation(() => undefined)
		}
		return { service, spies }
	}

	const emitAll = (service: PosthogService, distinctId?: string) => {
		service.identifyUser({ distinctId: distinctId ?? 'anon@booknex.app' })
		service.capture({ distinctId, event: 'any_event' })
		service.setPersonProperties(distinctId ?? 'anon@booknex.app', { a: 1 })
		service.captureException(new Error('boom'), distinctId)
	}

	it('sends nothing for a user who opted out of tracking', async () => {
		const { service, spies } = createEnabledService()
		service.setUserTrackingPreference('reader@booknex.app', false)
		emitAll(service, 'reader@booknex.app')
		for (const spy of Object.values(spies)) expect(spy).not.toHaveBeenCalled()

		service.setUserTrackingPreference('reader@booknex.app', true)
		service.capture({ distinctId: 'reader@booknex.app', event: 'again' })
		expect(spies.capture).toHaveBeenCalledTimes(1)
		await service.onModuleDestroy()
	})

	it('sends nothing inside a suppressed request tracking context', async () => {
		const { service, spies } = createEnabledService()
		runWithTrackingContext(false, () => {
			suppressTrackingInContext()
			emitAll(service, 'reader@booknex.app')
		})
		runWithTrackingContext(true, () => emitAll(service))
		for (const spy of Object.values(spies)) expect(spy).not.toHaveBeenCalled()
		await service.onModuleDestroy()
	})
})

describe('hasOptOutHeaders', () => {
	it('honours X-Tracking-Enabled, DNT and Sec-GPC', () => {
		expect(hasOptOutHeaders({ 'x-tracking-enabled': 'false' })).toBe(true)
		expect(hasOptOutHeaders({ 'x-tracking-enabled': '0' })).toBe(true)
		expect(hasOptOutHeaders({ dnt: '1' })).toBe(true)
		expect(hasOptOutHeaders({ 'sec-gpc': '1' })).toBe(true)
		expect(hasOptOutHeaders({ 'x-tracking-enabled': 'true' })).toBe(false)
		expect(hasOptOutHeaders({})).toBe(false)
		expect(isTrackingSuppressed()).toBe(false)
	})
})
