import { HttpException, Logger } from '@nestjs/common'
import type { ConfigService } from '@nestjs/config'
import type { JwtService } from '@nestjs/jwt'
import { describe, expect, it, vi } from 'vitest'
import { Role } from '../generated/prisma/client.js'
import { authErrors } from '../shared/errors.js'
import type { UserService } from '../user/user.service.js'
import type { EnvConfig } from '../utils/config/env-config.js'
import type { PrismaService } from '../utils/services/prisma.service.js'
import { AuthService } from './auth.service.js'

const createConfigService = (
	overrides: Partial<Record<keyof EnvConfig, string | undefined>> = {}
) => {
	const values: Record<string, string | undefined> = {
		GOOGLE_CLIENT_ID: ' web-client-1 , web-client-2 ',
		GOOGLE_CLIENT_SECRET: 'secret',
		GOOGLE_IOS_CLIENT_ID: 'ios-client-1',
		GOOGLE_ANDROID_CLIENT_ID: 'web-client-1',
		APPLE_CLIENT_ID: 'com.booknex.app',
		...overrides
	}
	return {
		getOrThrow: vi.fn((key: string) => {
			const val = values[key]
			if (!val) throw new Error(`Missing config: ${key}`)
			return val
		}),
		get: vi.fn((key: string) => values[key])
	} as unknown as ConfigService<EnvConfig>
}

const createAuthTestHarness = () => {
	const userRepo = {
		findUnique: vi.fn(),
		create: vi.fn(),
		update: vi.fn()
	}
	const prisma = {
		user: userRepo,
		genre: {
			findMany: vi.fn().mockResolvedValue([{ id: 'genre-1' }, { id: 'genre-2' }])
		}
	} as unknown as PrismaService

	const jwt = {
		sign: vi.fn((_payload: unknown, options?: { expiresIn?: string }) =>
			options?.expiresIn === '10d' ? 'mock-refresh' : 'mock-access'
		),
		verifyAsync: vi.fn()
	} as unknown as JwtService

	const usersService = {
		getUserById: vi.fn()
	} as unknown as UserService

	const configService = createConfigService()
	const service = new AuthService(prisma, jwt, usersService, configService)
	return { service, userRepo, jwt }
}

describe('AuthService', () => {
	it('passes trimmed deduplicated Google audiences to verifyIdToken', async () => {
		const { service, userRepo } = createAuthTestHarness()
		const googleClient = (
			service as unknown as {
				google: {
					verifyIdToken: (opts: {
						idToken: string
						audience: string[]
					}) => Promise<unknown>
				}
			}
		).google

		const verifySpy = vi.spyOn(googleClient, 'verifyIdToken').mockResolvedValue({
			getPayload: () => ({
				sub: 'google-sub-1',
				email: 'reader@example.com',
				email_verified: true,
				given_name: 'Jane',
				family_name: 'Reader'
			})
		} as never)

		userRepo.findUnique.mockResolvedValue({
			id: 'user-1',
			email: 'reader@example.com',
			role: Role.user
		})

		const result = await service.googleSign({ socialId: 'id-token-123' })

		expect(verifySpy).toHaveBeenCalledWith({
			idToken: 'id-token-123',
			audience: ['web-client-1', 'web-client-2', 'ios-client-1']
		})
		expect(result).toEqual({
			type: 'login',
			user: {
				id: 'user-1',
				email: 'reader@example.com',
				role: Role.user,
				trackingEnabled: true
			},
			accessToken: 'mock-access',
			refreshToken: 'mock-refresh'
		})
	})

	it('logs failure reason and rejects invalid Google tokens', async () => {
		const { service } = createAuthTestHarness()
		const warnSpy = vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => {})
		const googleClient = (
			service as unknown as {
				google: { verifyIdToken: () => Promise<unknown> }
			}
		).google
		vi.spyOn(googleClient, 'verifyIdToken').mockRejectedValue(
			new Error('Wrong recipient, payload audience != requiredAudience')
		)

		await expect(
			service.googleSign({ socialId: 'bad-token' })
		).rejects.toThrow(HttpException)

		expect(warnSpy).toHaveBeenCalledWith(
			expect.stringContaining('Wrong recipient')
		)
		warnSpy.mockRestore()
	})

	it('links legacy email account when verified Google account signs in', async () => {
		const { service, userRepo } = createAuthTestHarness()
		const googleClient = (
			service as unknown as {
				google: { verifyIdToken: () => Promise<unknown> }
			}
		).google
		vi.spyOn(googleClient, 'verifyIdToken').mockResolvedValue({
			getPayload: () => ({
				sub: 'google-sub-legacy',
				email: 'legacy@example.com',
				email_verified: true
			})
		} as never)

		userRepo.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({
			id: 'legacy-1',
			email: 'legacy@example.com',
			socialId: null,
			authType: null,
			role: Role.user
		})
		userRepo.update.mockResolvedValue({
			id: 'legacy-1',
			email: 'legacy@example.com',
			socialId: 'google-sub-legacy',
			authType: 'google',
			role: Role.user
		})

		const result = await service.googleSign({ socialId: 'valid-token' })

		expect(userRepo.update).toHaveBeenCalledWith({
			where: { id: 'legacy-1' },
			data: {
				socialId: 'google-sub-legacy',
				authType: 'google'
			}
		})
		expect(result.type).toBe('login')
		expect(result.user.id).toBe('legacy-1')
	})

	it('returns clear provider guidance when email belongs to Apple account', async () => {
		const { service, userRepo } = createAuthTestHarness()
		const googleClient = (
			service as unknown as {
				google: { verifyIdToken: () => Promise<unknown> }
			}
		).google
		vi.spyOn(googleClient, 'verifyIdToken').mockResolvedValue({
			getPayload: () => ({
				sub: 'google-sub-conflict',
				email: 'apple-user@example.com',
				email_verified: true
			})
		} as never)

		userRepo.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({
			id: 'apple-1',
			email: 'apple-user@example.com',
			socialId: 'apple-sub-1',
			authType: 'apple',
			role: Role.user
		})

		await expect(service.googleSign({ socialId: 'valid-token' })).rejects.toThrow(
			/Please continue with Apple/
		)
	})

	it('registers a new Google user with popular genres when account does not exist', async () => {
		const { service, userRepo } = createAuthTestHarness()
		const googleClient = (
			service as unknown as {
				google: { verifyIdToken: () => Promise<unknown> }
			}
		).google
		vi.spyOn(googleClient, 'verifyIdToken').mockResolvedValue({
			getPayload: () => ({
				sub: 'new-google-sub',
				email: 'newbie@example.com',
				email_verified: true,
				given_name: 'New',
				family_name: 'Reader',
				picture: 'https://example.com/avatar.png',
				locale: 'en'
			})
		} as never)

		userRepo.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null)
		userRepo.create.mockResolvedValue({
			id: 'created-1',
			email: 'newbie@example.com',
			role: Role.user
		})

		const result = await service.googleSign({ socialId: 'valid-token' })

		expect(result).toEqual({
			type: 'register',
			user: {
				id: 'created-1',
				email: 'newbie@example.com',
				role: Role.user,
				trackingEnabled: true
			},
			accessToken: 'mock-access',
			refreshToken: 'mock-refresh'
		})
		expect(authErrors.userExist).toBeTruthy()
	})
})
