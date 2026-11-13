import { useTypedNavigation } from '@/hooks'
import { useTabBarInset } from '@/navigation/use-tab-bar-inset'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useOTAVersion } from '@/screens/settings/getAppVersion'
import { Title } from '@/ui'
import Header from '@/ui/header/header'
import { haptics, useHapticsStore } from '@/utils/haptics'
import { openExternalUrl } from '@/utils/linking'
import { mailLink } from '@/shared/utils'
import { View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'
import * as List from './settings-list'

const Settings = () => {
	const { navigate } = useTypedNavigation()
	const tabInset = useTabBarInset()
	const user = useAuthStore(state => state.user)
	const { hapticsEnabled, setHapticsEnabled } = useHapticsStore(
		useShallow(state => ({
			hapticsEnabled: state.enabled,
			setHapticsEnabled: state.setEnabled
		}))
	)
	const { appVersion } = useOTAVersion()
	return (
		<>
			<Header.Head>
				<Header.BackWithTitle title='Settings' />
			</Header.Head>

			<View className='flex-1' style={{ paddingBottom: tabInset }}>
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
					<List.Item
						title='Contact support'
						onPress={() => openExternalUrl(mailLink, 'Contact support')}
					/>
					<List.Item
						title='Privacy policy'
						onPress={() =>
							openExternalUrl(
								'https://booknex.up.railway.app/privacy-policy',
								'Open Privacy policy'
							)
						}
					/>
					<List.Item
						title='Terms of service'
						onPress={() =>
							openExternalUrl(
								'https://booknex.up.railway.app/terms-of-service',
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
						title={`Donate`}
						description={`Support the development of the app`}
						onPress={() =>
							openExternalUrl(
								'https://boosty.to/booknex-app/donate',
								'Open Donate page'
							)
						}
					/>
					<List.Item
						description={user?.email}
						title={`Sign out`}
						onPress={() => navigate('Logout')}
					/>
				</View>
				<Title size='sm' center className='mb-4 mt-auto w-full text-center'>
					Version: {appVersion}
				</Title>
			</View>
		</>
	)
}
export default Settings
