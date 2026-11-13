import * as Haptics from 'expo-haptics'
import { Platform } from 'react-native'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { zustandStorage } from '@/utils/mmkv-wrapper'

export type HapticKind =
	| 'selection'
	| 'soft'
	| 'light'
	| 'medium'
	| 'rigid'
	| 'success'
	| 'warning'
	| 'error'

interface HapticsStoreState {
	enabled: boolean
	setEnabled: (enabled: boolean) => void
	toggle: () => boolean
}

export const useHapticsStore = create<HapticsStoreState>()(
	persist(
		(set, get) => ({
			enabled: true,
			setEnabled: (enabled: boolean) => set({ enabled }),
			toggle: () => {
				const next = !get().enabled
				set({ enabled: next })
				return next
			}
		}),
		{
			name: 'haptics-storage',
			storage: createJSONStorage(() => zustandStorage)
		}
	)
)

const TAP_COOLDOWN_MS = 45
const NOTIFICATION_COOLDOWN_MS = 220

let lastTapAt = 0
let lastNotificationAt = 0

const isNotificationKind = (kind: HapticKind) =>
	kind === 'success' || kind === 'warning' || kind === 'error'

const performAndroidFeedback = async (
	androidType: Haptics.AndroidHaptics,
	fallback: () => Promise<void>
) => {
	try {
		await Haptics.performAndroidHapticsAsync(androidType)
	} catch {
		await fallback()
	}
}

const dispatchNativeHaptic = async (kind: HapticKind) => {
	if (Platform.OS === 'android') {
		switch (kind) {
			case 'selection':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Segment_Tick,
					() => Haptics.selectionAsync()
				)
			case 'soft':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Clock_Tick,
					() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft)
				)
			case 'light':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Context_Click,
					() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
				)
			case 'medium':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Keyboard_Tap,
					() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
				)
			case 'rigid':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Virtual_Key,
					() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid)
				)
			case 'success':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Confirm,
					() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
				)
			case 'warning':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Long_Press,
					() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
				)
			case 'error':
				return performAndroidFeedback(
					Haptics.AndroidHaptics.Reject,
					() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
				)
		}
	}

	switch (kind) {
		case 'selection':
			return Haptics.selectionAsync()
		case 'soft':
			return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft)
		case 'light':
			return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
		case 'medium':
			return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
		case 'rigid':
			return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid)
		case 'success':
			return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
		case 'warning':
			return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
		case 'error':
			return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
	}
}

const CELEBRATION_SEQUENCE: { delayMs: number; kind: HapticKind }[] = [
	{ delayMs: 0, kind: 'success' },
	{ delayMs: 140, kind: 'light' },
	{ delayMs: 280, kind: 'medium' },
	{ delayMs: 460, kind: 'light' },
	{ delayMs: 640, kind: 'success' }
]

let celebrationTimers: ReturnType<typeof setTimeout>[] = []

const clearCelebrationTimers = () => {
	for (const timer of celebrationTimers) {
		clearTimeout(timer)
	}
	celebrationTimers = []
}

const triggerCelebrationHaptics = () => {
	if (!useHapticsStore.getState().enabled) return
	clearCelebrationTimers()

	for (const step of CELEBRATION_SEQUENCE) {
		if (step.delayMs === 0) {
			void dispatchNativeHaptic(step.kind).catch(() => {})
			continue
		}
		const timer = setTimeout(() => {
			if (!useHapticsStore.getState().enabled) return
			void dispatchNativeHaptic(step.kind).catch(() => {})
		}, step.delayMs)
		celebrationTimers.push(timer)
	}
}

export const triggerHaptic = (kind: HapticKind = 'light') => {
	if (!useHapticsStore.getState().enabled) return

	const now = Date.now()
	if (isNotificationKind(kind)) {
		if (now - lastNotificationAt < NOTIFICATION_COOLDOWN_MS) return
		lastNotificationAt = now
	} else {
		if (now - lastTapAt < TAP_COOLDOWN_MS) return
		lastTapAt = now
	}

	void dispatchNativeHaptic(kind).catch(() => {
		// Ignore when native module is unavailable (e.g. older dev build or unsupported device).
	})
}

export const haptics = {
	trigger: triggerHaptic,
	selection: () => triggerHaptic('selection'),
	soft: () => triggerHaptic('soft'),
	light: () => triggerHaptic('light'),
	medium: () => triggerHaptic('medium'),
	rigid: () => triggerHaptic('rigid'),
	success: () => triggerHaptic('success'),
	warning: () => triggerHaptic('warning'),
	error: () => triggerHaptic('error'),
	celebrate: triggerCelebrationHaptics,
	isEnabled: () => useHapticsStore.getState().enabled
}
