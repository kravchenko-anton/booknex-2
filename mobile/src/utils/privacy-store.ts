import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { zustandStorage } from './mmkv-wrapper'

interface PrivacyState {
	/** Whether product analytics (PostHog) and user-linked diagnostics (Sentry) are enabled. */
	trackingEnabled: boolean
	setTrackingEnabled: (enabled: boolean) => void
}

export const usePrivacyStore = create<PrivacyState>()(
	persist(
		set => ({
			trackingEnabled: true,
			setTrackingEnabled: enabled => set({ trackingEnabled: enabled })
		}),
		{
			name: 'privacy-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)

/** Synchronous getter used by analytics, error-tracking, and HTTP interceptors. */
export const isTrackingEnabled = (): boolean =>
	usePrivacyStore.getState().trackingEnabled

/** Updates persisted local tracking preference immediately. */
export const setTrackingEnabledLocally = (enabled: boolean) => {
	usePrivacyStore.getState().setTrackingEnabled(enabled)
}
