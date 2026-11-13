import { HttpStatus, Injectable, Logger, Optional } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { OAuth2Client } from 'google-auth-library'
import { createRemoteJWKSet, jwtVerify } from 'jose'
import { Role, type User } from '../generated/prisma/client.js'
import { ReturnGenreObject } from '../genre/return.genre.object.js'
import { PosthogService } from '../posthog/posthog.service.js'
import { suppressTrackingInContext } from '../posthog/tracking-context.js'
import { authErrors, globalErrors } from '../shared/errors.js'
import { UserService } from '../user/user.service.js'
import type { EnvConfig } from '../utils/config/env-config.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { AppleAuthDto, GoogleAuthDto } from './auth.dto.js'
import { AppleTokenService } from './apple-token.service.js'

const appleJwks = createRemoteJWKSet(
	new URL('https://appleid.apple.com/auth/keys')
)

type SocialProvider = 'google' | 'apple'

interface SocialProfile {
	provider: SocialProvider
	socialId: string
	email?: string
	emailVerified: boolean
	fullName?: string
	picture?: string
	location?: string
	appleRefreshToken?: string
}

@Injectable()
export class AuthService {
	private readonly logger = new Logger(AuthService.name)
	private readonly google: OAuth2Client
	private readonly googleAudiences: string[]

	constructor(
		private readonly prisma: PrismaService,
		private readonly jwt: JwtService,
		private readonly usersService: UserService,
		private readonly configService: ConfigService<EnvConfig>,
		@Optional() private readonly posthog?: PosthogService,
		@Optional() private readonly appleTokens?: AppleTokenService
	) {
		const rawClientIds = [
			configService.getOrThrow('GOOGLE_CLIENT_ID'),
			configService.get('GOOGLE_IOS_CLIENT_ID'),
			configService.get('GOOGLE_ANDROID_CLIENT_ID')
		]
			.filter((value): value is string => Boolean(value))
			.flatMap(value => value.split(','))
			.map(value => value.trim())
			.filter(Boolean)

		this.googleAudiences = Array.from(new Set(rawClientIds))
		this.google = new OAuth2Client(
			this.googleAudiences[0],
			configService.get('GOOGLE_CLIENT_SECRET')
		)
	}

	async googleSign(dto: GoogleAuthDto) {
		const ticket = await this.google
			.verifyIdToken({
				idToken: dto.socialId,
				audience: this.googleAudiences
			})
			.catch((error: unknown) => {
				const reason = error instanceof Error ? error.message : String(error)
				this.logger.warn(`Google ID token verification failed: ${reason}`)
				this.posthog?.capture({
					event: 'server_auth_failed',
					properties: {
						provider: 'google',
						reason: 'invalid_google_token',
						error_message: reason
					}
				})
				throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken)
			})

		const data = ticket.getPayload()
		if (!data?.sub) {
			this.logger.warn('Google ID token payload is missing sub')
			this.posthog?.capture({
				event: 'server_auth_failed',
				properties: {
					provider: 'google',
					reason: 'missing_sub'
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken)
		}

		const fullName =
			data.given_name && data.family_name
				? `${data.given_name} ${data.family_name}`
				: data.name

		return this.signWithSocialProfile({
			provider: 'google',
			socialId: data.sub,
			email: data.email,
			emailVerified: data.email_verified === true,
			fullName,
			picture: data.picture,
			location: data.locale
		})
	}

	async appleSign(dto: AppleAuthDto) {
		const audience = this.configService.getOrThrow('APPLE_CLIENT_ID')
		const payload = await jwtVerify(dto.socialId, appleJwks, {
			issuer: 'https://appleid.apple.com',
			audience
		})
			.then(result => result.payload)
			.catch((error: unknown) => {
				const reason = error instanceof Error ? error.message : String(error)
				this.logger.warn(`Apple ID token verification failed: ${reason}`)
				this.posthog?.capture({
					event: 'server_auth_failed',
					properties: {
						provider: 'apple',
						reason: 'invalid_apple_token',
						error_message: reason
					}
				})
				throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken)
			})

		const sub = typeof payload.sub === 'string' ? payload.sub : null
		if (!sub) {
			this.logger.warn('Apple ID token payload is missing sub')
			this.posthog?.capture({
				event: 'server_auth_failed',
				properties: {
					provider: 'apple',
					reason: 'missing_sub'
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken)
		}

		const email =
			typeof payload.email === 'string' ? payload.email : undefined
		const emailVerified =
			payload.email_verified === true || payload.email_verified === 'true'
		const appleRefreshToken = dto.authorizationCode
			? await this.appleTokens?.exchangeAuthorizationCode(dto.authorizationCode)
			: null

		return this.signWithSocialProfile({
			provider: 'apple',
			socialId: sub,
			email,
			emailVerified,
			appleRefreshToken: appleRefreshToken ?? undefined
		})
	}

	private trackAuthSuccess(
		user: User,
		authType: 'login' | 'register',
		provider: SocialProvider,
		linkedLegacyAccount = false
	) {
		if (user.trackingEnabled === false) {
			this.posthog?.setUserTrackingPreference(user.email, false)
			suppressTrackingInContext()
			return
		}
		this.posthog?.identifyUser({
			distinctId: user.email,
			userId: user.id,
			authType: user.authType ?? provider,
			fullName: user.fullName,
			role: user.role,
			goalMinutes: user.goalMinutes,
			createdAt: user.createdAt
		})
		this.posthog?.capture({
			distinctId: user.email,
			event: 'server_user_authenticated',
			properties: {
				auth_type: authType,
				provider,
				user_id: user.id,
				...(typeof user.goalMinutes === 'number'
					? { goal_minutes: user.goalMinutes }
					: {}),
				...(linkedLegacyAccount ? { linked_legacy_account: true } : {})
			}
		})
	}

	private async signWithSocialProfile(profile: SocialProfile) {
		const invalidTokenMessage =
			profile.provider === 'google'
				? authErrors.invalidGoogleToken
				: authErrors.invalidAppleToken

		const existingBySocial = await this.prisma.user.findUnique({
			where: { socialId: profile.socialId }
		})
		if (existingBySocial) {
			const user = profile.appleRefreshToken
				? await this.prisma.user.update({
						where: { id: existingBySocial.id },
						data: { appleRefreshToken: profile.appleRefreshToken }
					})
				: existingBySocial
			this.trackAuthSuccess(user, 'login', profile.provider)
			return {
				type: 'login' as const,
				user: this.userFields(user),
				...this.issueToken(user.id)
			}
		}

		if (!profile.email) {
			this.logger.warn(
				`${profile.provider} auth failed: new social user payload is missing email`
			)
			this.posthog?.capture({
				event: 'server_auth_failed',
				properties: {
					provider: profile.provider,
					reason: 'missing_email'
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, invalidTokenMessage)
		}

		const existingByEmail = await this.prisma.user.findUnique({
			where: { email: profile.email }
		})

		if (existingByEmail) {
			if (!existingByEmail.socialId && profile.emailVerified) {
				const linkedUser = await this.prisma.user.update({
					where: { id: existingByEmail.id },
					data: {
						socialId: profile.socialId,
						authType: profile.provider,
						...(profile.appleRefreshToken
							? { appleRefreshToken: profile.appleRefreshToken }
							: {})
					}
				})
				this.logger.log(
					`Linked legacy account ${existingByEmail.id} to ${profile.provider}`
				)
				this.trackAuthSuccess(linkedUser, 'login', profile.provider, true)
				return {
					type: 'login' as const,
					user: this.userFields(linkedUser),
					...this.issueToken(linkedUser.id)
				}
			}

			if (
				existingByEmail.socialId &&
				existingByEmail.authType &&
				existingByEmail.authType !== profile.provider
			) {
				const providerLabel =
					existingByEmail.authType === 'apple' ? 'Apple' : 'Google'
				this.posthog?.capture({
					distinctId: existingByEmail.email,
					event: 'server_auth_failed',
					properties: {
						provider: profile.provider,
						reason: 'provider_mismatch',
						existing_provider: existingByEmail.authType
					}
				})
				throw serverError(
					HttpStatus.BAD_REQUEST,
					`This email is already registered with ${providerLabel}. Please continue with ${providerLabel}.`
				)
			}

			this.posthog?.capture({
				distinctId: existingByEmail.email,
				event: 'server_auth_failed',
				properties: {
					provider: profile.provider,
					reason: 'user_already_exists'
				}
			})
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.userExist)
		}

		const popularGenres = await this.getPopular()
		const newUser = await this.prisma.user.create({
			data: {
				email: profile.email,
				socialId: profile.socialId,
				authType: profile.provider,
				appleRefreshToken: profile.appleRefreshToken ?? null,
				goalMinutes: 10,
				selectedGenres: {
					connect: popularGenres.map(genre => ({
						id: genre.id
					}))
				},
				role: Role.user,
				fullName: profile.fullName || profile.email.split('@')[0],
				picture: profile.picture || 'fallback.png',
				location: profile.location || 'unknown'
			}
		})

		this.trackAuthSuccess(newUser, 'register', profile.provider)

		return {
			type: 'register' as const,
			user: this.userFields(newUser),
			...this.issueToken(newUser.id)
		}
	}

	async refresh(refreshToken: string) {
		const result: { id: string } = await this.jwt
			.verifyAsync(refreshToken)
			.catch((error: unknown) => {
				const reason =
					error instanceof Error ? error.message : String(error)
				this.logger.warn(`Refresh token verification failed: ${reason}`)
				throw serverError(HttpStatus.BAD_REQUEST, reason)
			})
		if (!result)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.invalidValue)
		const user = await this.usersService.getUserById(result.id, {
			email: true,
			id: true
		})

		const tokens = this.issueToken(user.id)
		return {
			user,
			...tokens
		}
	}

	issueToken(userId: string) {
		const data = { id: userId }
		return {
			// Keep access tokens usable; 10s "dev" expiry made every action 401
			// when Railway also runs with NODE_ENV=development.
			accessToken: this.jwt.sign(data, {
				expiresIn: '15m'
			}),
			refreshToken: this.jwt.sign(data, {
				expiresIn: '10d'
			})
		}
	}

	async getPopular() {
		return this.prisma.genre.findMany({
			take: 3,
			select: ReturnGenreObject
		})
	}

	async checkEmailExist(email: string) {
		const user = await this.prisma.user.findUnique({
			where: {
				email
			}
		})
		if (user) throw serverError(HttpStatus.BAD_REQUEST, authErrors.userExist)
	}

	userFields(
		user: Pick<User, 'id' | 'email' | 'role'> &
			Partial<Pick<User, 'trackingEnabled'>>
	) {
		return {
			id: user.id,
			email: user.email,
			role: user.role,
			trackingEnabled: user.trackingEnabled ?? true
		}
	}
}
