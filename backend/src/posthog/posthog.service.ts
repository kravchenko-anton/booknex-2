import { Injectable, Logger, type OnModuleDestroy } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PostHog } from 'posthog-node'
import type { EnvConfig } from '../utils/config/env-config.js'
import { isTrackingSuppressed } from './tracking-context.js'

export interface IdentifyUserInput {
	distinctId: string
	userId?: string
	email?: string
	authType?: string
	fullName?: string
	role?: string
	goalMinutes?: number
	createdAt?: Date | string
	extra?: Record<string, unknown>
	setOnce?: Record<string, unknown>
}

export interface CaptureEventInput {
	distinctId?: string
	event: string
	properties?: Record<string, unknown>
	timestamp?: Date
}

@Injectable()
export class PosthogService implements OnModuleDestroy {
	private readonly logger = new Logger(PosthogService.name)
	readonly client: PostHog | null

	constructor(private readonly configService: ConfigService<EnvConfig>) {
		const apiKey = this.configService.get('POSTHOG_API_KEY')
		const host =
			this.configService.get('POSTHOG_HOST') || 'https://us.i.posthog.com'

		if (!apiKey) {
			this.client = null
			this.logger.warn('PostHog analytics disabled (POSTHOG_API_KEY not set)')
			return
		}

		this.client = new PostHog(apiKey, {
			host,
			flushAt: 20,
			flushInterval: 10000
		})
	}

	async onModuleDestroy() {
		if (!this.client) return
		try {
			await this.client.shutdown()
		} catch (error) {
			this.logger.warn(
				`PostHog shutdown failed: ${error instanceof Error ? error.message : String(error)}`
			)
		}
	}

	resolveDistinctId(explicitDistinctId?: string): string | undefined {
		if (explicitDistinctId?.trim()) return explicitDistinctId.trim()
		const contextDistinctId = this.client?.getContext()?.distinctId
		if (typeof contextDistinctId === 'string' && contextDistinctId.trim()) {
			return contextDistinctId.trim()
		}
		return undefined
	}

	/**
	 * Distinct IDs (emails) of users who opted out during this process lifetime.
	 * Covers background work that runs outside a request tracking context.
	 */
	private readonly optedOutDistinctIds = new Set<string>()

	/** Records a user's analytics preference so no further events are sent for them. */
	setUserTrackingPreference(distinctId: string, enabled: boolean) {
		const key = distinctId.trim()
		if (!key) return
		if (enabled) this.optedOutDistinctIds.delete(key)
		else this.optedOutDistinctIds.add(key)
	}

	/** True when analytics must not be sent for this event. */
	isSuppressed(distinctId?: string): boolean {
		if (!this.client || isTrackingSuppressed()) return true
		const resolved = this.resolveDistinctId(distinctId)
		return resolved ? this.optedOutDistinctIds.has(resolved) : false
	}

	identifyUser(input: IdentifyUserInput) {
		if (!input.distinctId.trim() || this.isSuppressed(input.distinctId)) return
		if (!this.client) return
		const distinctId = input.distinctId.trim()
		const setProps: Record<string, unknown> = {
			email: input.email ?? distinctId,
			...(input.userId ? { user_id: input.userId } : {}),
			...(input.authType
				? { auth_type: input.authType, auth_provider: input.authType }
				: {}),
			...(input.fullName && input.fullName !== 'unknown'
				? { name: input.fullName }
				: {}),
			...(input.role ? { role: input.role } : {}),
			...(typeof input.goalMinutes === 'number'
				? { goal_minutes: input.goalMinutes }
				: {}),
			...input.extra
		}

		const createdAtIso =
			input.createdAt instanceof Date
				? input.createdAt.toISOString()
				: input.createdAt
		const setOnceProps: Record<string, unknown> = {
			...(createdAtIso ? { created_at: createdAtIso } : {}),
			...(input.authType ? { initial_auth_provider: input.authType } : {}),
			...input.setOnce
		}

		this.client.identify({
			distinctId,
			properties: {
				$set: setProps,
				...(Object.keys(setOnceProps).length > 0
					? { $set_once: setOnceProps }
					: {})
			}
		})
	}

	setPersonProperties(
		distinctId: string | undefined,
		properties: Record<string, unknown>,
		propertiesOnce?: Record<string, unknown>
	) {
		const resolved = this.resolveDistinctId(distinctId)
		if (!this.client || !resolved || this.isSuppressed(resolved)) return
		this.client.setPersonProperties({
			distinctId: resolved,
			properties,
			...(propertiesOnce ? { propertiesOnce } : {})
		})
	}

	capture({ distinctId, event, properties, timestamp }: CaptureEventInput) {
		if (!this.client || this.isSuppressed(distinctId)) return
		const resolvedDistinctId = this.resolveDistinctId(distinctId) ?? 'server'
		this.client.capture({
			distinctId: resolvedDistinctId,
			event,
			properties: {
				environment: this.configService.get('NODE_ENV') || 'development',
				...properties
			},
			...(timestamp ? { timestamp } : {})
		})
	}

	captureException(
		error: unknown,
		distinctId?: string,
		properties?: Record<string, unknown>
	) {
		if (!this.client || this.isSuppressed(distinctId)) return
		const resolvedDistinctId = this.resolveDistinctId(distinctId)
		this.client.captureException(error, resolvedDistinctId, {
			environment: this.configService.get('NODE_ENV') || 'development',
			...properties
		})
	}
}
