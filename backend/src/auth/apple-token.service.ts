import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { SignJWT, importPKCS8 } from 'jose'
import type { EnvConfig } from '../utils/config/env-config.js'

const APPLE_AUDIENCE = 'https://appleid.apple.com'
const APPLE_TOKEN_URL = 'https://appleid.apple.com/auth/token'
const APPLE_REVOKE_URL = 'https://appleid.apple.com/auth/revoke'

/**
 * Sign in with Apple REST API client: exchanges authorization codes for
 * refresh tokens and revokes them when a user deletes their account
 * (App Store Review Guideline 5.1.1(v)).
 *
 * Every method is non-fatal: if credentials are missing or Apple is
 * unreachable it logs a warning and returns `null`/`false`, so account
 * deletion is never blocked.
 */
@Injectable()
export class AppleTokenService {
	private readonly logger = new Logger(AppleTokenService.name)

	constructor(private readonly configService: ConfigService<EnvConfig>) {}

	/** True when APPLE_TEAM_ID, APPLE_KEY_ID and APPLE_PRIVATE_KEY are set. */
	get isConfigured(): boolean {
		return Boolean(
			this.configService.get('APPLE_TEAM_ID') &&
				this.configService.get('APPLE_KEY_ID') &&
				this.configService.get('APPLE_PRIVATE_KEY')
		)
	}

	private get clientId(): string {
		return this.configService.get('APPLE_CLIENT_ID') || 'com.booknex.app'
	}

	/** Builds the ES256 `client_secret` JWT required by Apple's REST endpoints. */
	private async createClientSecret(): Promise<string> {
		const teamId = this.configService.get('APPLE_TEAM_ID') as string
		const keyId = this.configService.get('APPLE_KEY_ID') as string
		const privateKey = this.configService.get('APPLE_PRIVATE_KEY') as string
		const key = await importPKCS8(privateKey, 'ES256')
		return new SignJWT({})
			.setProtectedHeader({ alg: 'ES256', kid: keyId })
			.setIssuer(teamId)
			.setSubject(this.clientId)
			.setAudience(APPLE_AUDIENCE)
			.setIssuedAt()
			.setExpirationTime('5m')
			.sign(key)
	}

	private async post(url: string, params: Record<string, string>) {
		const body = new URLSearchParams({
			client_id: this.clientId,
			client_secret: await this.createClientSecret(),
			...params
		})
		return fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body
		})
	}

	private warn(action: string, error: unknown) {
		const reason = error instanceof Error ? error.message : String(error)
		this.logger.warn(`Apple ${action} failed: ${reason}`)
	}

	/** Exchanges an authorization code for a refresh token, or returns null. */
	async exchangeAuthorizationCode(code: string): Promise<string | null> {
		if (!this.isConfigured || !code.trim()) return null
		try {
			const response = await this.post(APPLE_TOKEN_URL, {
				code: code.trim(),
				grant_type: 'authorization_code'
			})
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${await response.text()}`)
			}
			const data = (await response.json()) as { refresh_token?: string }
			return data.refresh_token ?? null
		} catch (error) {
			this.warn('authorization code exchange', error)
			return null
		}
	}

	/** Revokes a refresh token. Returns true on success. */
	async revokeRefreshToken(token: string): Promise<boolean> {
		if (!this.isConfigured || !token.trim()) return false
		try {
			const response = await this.post(APPLE_REVOKE_URL, {
				token: token.trim(),
				token_type_hint: 'refresh_token'
			})
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${await response.text()}`)
			}
			return true
		} catch (error) {
			this.warn('token revocation', error)
			return false
		}
	}

	/**
	 * Revokes the user's Sign in with Apple grant using the stored refresh token,
	 * or a fresh authorization code when no token is stored.
	 */
	async revokeUserGrant(input: {
		refreshToken?: string | null
		authorizationCode?: string | null
	}): Promise<boolean> {
		if (!this.isConfigured) {
			this.logger.warn(
				'Apple token revocation skipped: APPLE_TEAM_ID/APPLE_KEY_ID/APPLE_PRIVATE_KEY not set'
			)
			return false
		}
		if (input.refreshToken && (await this.revokeRefreshToken(input.refreshToken))) {
			return true
		}
		if (!input.authorizationCode) return false
		const token = await this.exchangeAuthorizationCode(input.authorizationCode)
		return token ? this.revokeRefreshToken(token) : false
	}
}
