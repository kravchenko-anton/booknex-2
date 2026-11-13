import type { EnvConfig } from '../utils/config/env-config.js'
import { HttpStatus, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { Role, type User } from '../generated/prisma/client.js'
import { hash, verify } from 'argon2'
import { createRemoteJWKSet, jwtVerify } from 'jose'
import { authErrors, globalErrors } from '../shared/errors.js'
import { OAuth2Client } from 'google-auth-library'
import { ReturnGenreObject } from '../genre/return.genre.object.js'
import { UserService } from '../user/user.service.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { AppleAuthDto, AuthDto, GoogleAuthDto } from './auth.dto.js'

const appleJwks = createRemoteJWKSet(
	new URL('https://appleid.apple.com/auth/keys')
)

@Injectable()
export class AuthService {
	private google: OAuth2Client

	constructor(
		private readonly prisma: PrismaService,
		private readonly jwt: JwtService,
		private readonly usersService: UserService,
		private readonly configService: ConfigService<EnvConfig>
	) {
		this.google = new OAuth2Client(
			configService.get('GOOGLE_CLIENT_ID'),
			configService.get('GOOGLE_CLIENT_SECRET')
		)
	}

	async login(dto: AuthDto) {
		const user = await this.validateUser(dto)
		const tokens = this.issueToken(user.id)

		return {
			user: this.userFields(user),
			...tokens
		}
	}

	async register(dto: AuthDto) {
		await this.checkEmailExist(dto.email)
		const popularGenres = await this.getPopular()
		const user = await this.prisma.user.create({
			data: {
				email: dto.email,
				authType: 'email',
				password: await hash(dto.password),
				goalMinutes: 10,
				selectedGenres: {
					connect: popularGenres.map(genre => ({
						id: genre.id
					}))
				}
			}
		})

		const tokens = this.issueToken(user.id)
		return {
			user: this.userFields(user),
			...tokens
		}
	}

	async googleSign(dto: GoogleAuthDto) {
		const ticket = await this.google
			.verifyIdToken({
				idToken: dto.socialId,
				audience: [this.configService.getOrThrow('GOOGLE_CLIENT_ID')]
			})
			.catch(() => {
				throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken)
			})

		const data = ticket.getPayload()
		if (!data?.sub)
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken)

		const user = await this.prisma.user.findUnique({
			where: {
				socialId: data.sub
			}
		})
		if (user) {
			const tokens = this.issueToken(user.id)

			return {
				type: 'login',
				user: this.userFields(user),
				...tokens
			}
		}

		if (!data.email)
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken)
		await this.checkEmailExist(data.email)
		const popularGenres = await this.getPopular()
		const newUser = await this.prisma.user.create({
			data: {
				email: data.email,
				socialId: data.sub,
				authType: 'google',
				goalMinutes: 10,
				selectedGenres: {
					connect: popularGenres.map(genre => ({
						id: genre.id
					}))
				},
				role: Role.user,
				fullName:
					data.given_name && data.family_name
						? `${data.given_name} ${data.family_name}`
						: data.email.split('@')[0],
				picture: data.picture || 'fallback.png',
				location: data.locale || 'unknown'
			}
		})

		const newTokens = this.issueToken(newUser.id)
		return {
			type: 'register',
			user: this.userFields(newUser),
			...newTokens
		}
	}

	async appleSign(dto: AppleAuthDto) {
		const audience = this.configService.getOrThrow('APPLE_CLIENT_ID')
		const payload = await jwtVerify(dto.socialId, appleJwks, {
			issuer: 'https://appleid.apple.com',
			audience
		})
			.then(result => result.payload)
			.catch(() => {
				throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken)
			})

		const sub = typeof payload.sub === 'string' ? payload.sub : null
		if (!sub)
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken)

		const user = await this.prisma.user.findUnique({
			where: {
				socialId: sub
			}
		})
		if (user) {
			const tokens = this.issueToken(user.id)
			return {
				type: 'login',
				user: this.userFields(user),
				...tokens
			}
		}

		const email =
			typeof payload.email === 'string' ? payload.email : undefined
		if (!email)
			throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken)

		await this.checkEmailExist(email)
		const popularGenres = await this.getPopular()
		const newUser = await this.prisma.user.create({
			data: {
				email,
				socialId: sub,
				authType: 'apple',
				goalMinutes: 10,
				selectedGenres: {
					connect: popularGenres.map(genre => ({
						id: genre.id
					}))
				},
				role: Role.user,
				fullName: email.split('@')[0],
				picture: 'fallback.png',
				location: 'unknown'
			}
		})

		const newTokens = this.issueToken(newUser.id)
		return {
			type: 'register',
			user: this.userFields(newUser),
			...newTokens
		}
	}

	async refresh(refreshToken: string) {
		const result: { id: string } = await this.jwt
			.verifyAsync(refreshToken)
			.catch(error => {
				throw serverError(HttpStatus.BAD_REQUEST, error.message)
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
	async validateUser(dto: AuthDto) {
		const user = await this.prisma.user.findUnique({
			where: {
				email: dto.email
			},
			select: {
				password: true,
				id: true,
				role: true,
				email: true
			}
		})
		console.log(user)
		if (!user?.password)
			throw serverError(
				HttpStatus.BAD_REQUEST,
				authErrors.passwordOrEmailInvalid
			)
		const isPasswordValid = await verify(user.password, dto.password)
		if (!isPasswordValid)
			throw serverError(
				HttpStatus.BAD_REQUEST,
				authErrors.passwordOrEmailInvalid
			)

		return user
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

	userFields(user: Pick<User, 'id' | 'email' | 'role'>) {
		return {
			id: user.id,
			email: user.email,
			role: user.role
		}
	}
}
