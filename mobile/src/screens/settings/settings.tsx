import api from '@/api'
import { useTypedNavigation } from '@/hooks'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useOTAVersion } from '@/screens/settings/getAppVersion'
import { mailLink } from '@/shared/utils'
import { ScrollLayout, Title } from '@/ui'
import Header from '@/ui/header/header'
import { haptics, useHapticsStore } from '@/utils/haptics'
import { openExternalUrl } from '@/utils/linking'
import { applyTrackingPreference, identifyUser } from '@/utils/posthog'
import { usePrivacyStore } from '@/utils/privacy-store'
import { errorToast } from '@/utils/toast'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'
import * as List from './settings-list'

const Settings = () => {
	const { navigate } = useTypedNavigation()
	const user = useAuthStore(state => state.user)
	const lastAuthProvider = useAuthStore(state => state.lastAuthProvider)
	const authType = useAuthStore(state => state.authType)
	const { hapticsEnabled, setHapticsEnabled } = useHapticsStore(
		useShallow(state => ({
			hapticsEnabled: state.enabled,
			setHapticsEnabled: state.setEnabled
		}))
	)
	const trackingEnabled = usePrivacyStore(state => state.trackingEnabled)
	const [isUpdatingTracking, setIsUpdatingTracking] = useState(false)
	const { appVersion } = useOTAVersion()

	useEffect(() => {
		if (!user) return
		let active = true
		void api.user
			.getPrivacy()
			.then(({ data }) => {
				if (active && typeof data?.trackingEnabled === 'boolean') {
					applyTrackingPreference(data.trackingEnabled)
				}
			})
			.catch(() => {
				// Keep cached local preference when offline.
			})
		return () => {
			active = false
		}
	}, [user])

	const handleToggleTracking = async (next: boolean) => {
		if (isUpdatingTracking) return
		const previous = trackingEnabled
		applyTrackingPreference(next)
		if (next) {
			haptics.selection()
			if (user?.email) {
				identifyUser(user, {
					authProvider: lastAuthProvider,
					authType
				})
			}
		}
		if (!user) return
		setIsUpdatingTracking(true)
		try {
			await api.user.updateTracking({ trackingEnabled: next })
		} catch (error) {
			applyTrackingPreference(previous)
			errorToast(error, {
				scope: 'settings:update-tracking',
				action: 'Update Analytics & Tracking'
			})
		} finally {
			setIsUpdatingTracking(false)
		}
	}

	return (
		<>
			<Header.Head>
				<Header.BackWithTitle title='Settings' />
			</Header.Head>

			<ScrollLayout edges={['right', 'left']}>
				<View className='pt-4'>
					<List.ToggleItem
						title='Haptic feedback'
						description='Tactile responses for taps and events'
						value={hapticsEnabled}
						onValueChange={next => {
							setHapticsEnabled(next)
							if (next) haptics.selection()
						}}
					/>
					<List.ToggleItem
						title='Analytics & Tracking'
						description='Product analytics and diagnostics linked to your account'
						value={trackingEnabled}
						onValueChange={next => {
							void handleToggleTracking(next)
						}}
					/>
					<List.Item
						title='Contact support'
						onPress={() => openExternalUrl(mailLink, 'Contact support')}
					/>
					<List.Item
						title='Privacy policy'
						onPress={() =>
							openExternalUrl(
								'https://booknext.anton-kravchenko.com/privacy-policy',
								'Open Privacy policy'
							)
						}
					/>
					<List.Item
						title='Terms of service'
						onPress={() =>
							openExternalUrl(
								'https://booknext.anton-kravchenko.com/terms-of-service',
								'Open Terms of service'
							)
						}
					/>

					<List.Item
						title='Community chat'
						onPress={() =>
							openExternalUrl('https://t.me/boknex', 'Open Community chat')
						}
					/>
					<List.Item
						title='Donate'
						description='Support the development of the app'
						onPress={() =>
							openExternalUrl(
								'https://boosty.to/booknex-app/donate',
								'Open Donate page'
							)
						}
					/>
					<List.Item
						description={user?.email}
						title='Sign out'
						onPress={() => navigate('Logout')}
					/>
					<List.Item
						title='Delete account'
						description='Permanently delete your account with all data'
						onPress={() => navigate('DeleteAccount')}
					/>
				</View>
				<Title size='sm' center className='mb-6 mt-6 w-full text-center'>
					Version: {appVersion}
				</Title>
			</ScrollLayout>
		</>
	)
}
export default Settings
