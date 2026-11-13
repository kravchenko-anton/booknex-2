import { HttpException } from '@nestjs/common'
import { describe, expect, it, vi } from 'vitest'
import type { AppleTokenService } from '../auth/apple-token.service.js'
import type { PosthogService } from '../posthog/posthog.service.js'
import type { StorageService } from '../storage/storage.service.js'
import type { PrismaService } from '../utils/services/prisma.service.js'
import { UserService } from './user.service.js'

const createUserHarness = () => {
	const prisma = {
		user: {
			findUnique: vi.fn(),
			update: vi.fn(),
			delete: vi.fn()
		},
		readingHistory: { deleteMany: vi.fn() },
		reaction: { deleteMany: vi.fn() },
		impression: { deleteMany: vi.fn() },
		book: {
			deleteMany: vi.fn(),
			count: vi.fn().mockResolvedValue(0)
		},
		author: {
			count: vi.fn().mockResolvedValue(0)
		},
		$transaction: vi.fn().mockResolvedValue([])
	}
	const posthog = {
		setUserTrackingPreference: vi.fn()
	}
	const storage = {
		remove: vi.fn().mockResolvedValue(true)
	}
	const appleTokens = {
		revokeUserGrant: vi.fn().mockResolvedValue(true)
	}

	const service = new UserService(
		prisma as unknown as PrismaService,
		posthog as unknown as PosthogService,
		storage as unknown as StorageService,
		appleTokens as unknown as AppleTokenService
	)

	return { service, prisma, posthog, storage, appleTokens }
}

describe('UserService privacy & account deletion', () => {
	it('returns and updates tracking preference while syncing PostHog suppression', async () => {
		const { service, prisma, posthog } = createUserHarness()

		prisma.user.findUnique.mockResolvedValueOnce({ trackingEnabled: true })
		await expect(service.getPrivacy('user-1')).resolves.toEqual({
			trackingEnabled: true
		})

		prisma.user.update.mockResolvedValueOnce({
			email: 'reader@booknex.app',
			trackingEnabled: false
		})
		await expect(service.updateTracking('user-1', false)).resolves.toEqual({
			trackingEnabled: false
		})
		expect(posthog.setUserTrackingPreference).toHaveBeenCalledWith(
			'reader@booknex.app',
			false
		)
	})

	it('revokes Apple token, deletes owned books/history/user in a transaction, and cleans up unreferenced files', async () => {
		const { service, prisma, posthog, storage, appleTokens } =
			createUserHarness()

		prisma.user.findUnique.mockResolvedValueOnce({
			id: 'user-apple-1',
			email: 'apple@booknex.app',
			authType: 'apple',
			appleRefreshToken: 'stored-refresh-token',
			ownedBooks: [
				{
					id: 'book-1',
					ebook: 'ebooks/1-private.epub',
					picture: 'booksCovers/1-cover.jpg'
				}
			]
		})

		const result = await service.deleteAccount('user-apple-1', 'fresh-code')

		expect(result).toEqual({
			deleted: true,
			appleTokenRevoked: true
		})
		expect(posthog.setUserTrackingPreference).toHaveBeenCalledWith(
			'apple@booknex.app',
			false
		)
		expect(appleTokens.revokeUserGrant).toHaveBeenCalledWith({
			refreshToken: 'stored-refresh-token',
			authorizationCode: 'fresh-code'
		})
		expect(prisma.$transaction).toHaveBeenCalledTimes(1)
		expect(storage.remove).toHaveBeenCalledWith('ebooks/1-private.epub')
		expect(storage.remove).toHaveBeenCalledWith('booksCovers/1-cover.jpg')
	})

	it('rejects deleteAccount when user does not exist', async () => {
		const { service, prisma } = createUserHarness()
		prisma.user.findUnique.mockResolvedValueOnce(null)
		await expect(service.deleteAccount('missing')).rejects.toThrow(
			HttpException
		)
	})
})
