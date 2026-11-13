import { useTypedNavigation } from '@/hooks'
import { useTabBarInset } from '@/navigation/use-tab-bar-inset'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { useOTAVersion } from '@/screens/settings/getAppVersion'
import { Title } from '@/ui'
import Header from '@/ui/header/header'
import { mailLink } from '@/shared/utils'
import { Linking, View } from 'react-native'
import * as List from './settings-list'

const Settings = () => {
	const { navigate } = useTypedNavigation()
	const tabInset = useTabBarInset()
	const user = useAuthStore(state => state.user)
	const { appVersion } = useOTAVersion()
	return (
		<>
			<Header.Head>
				<Header.BackWithTitle title='Settings' />
			</Header.Head>

			<View className='flex-1' style={{ paddingBottom: tabInset }}>
				<View className='pt-4'>
					<List.Item
						title='Contact support'
						onPress={() => Linking.openURL(mailLink)}
					/>
					<List.Item
						title='Privacy policy'
						onPress={() =>
							Linking.openURL('https://booknex.up.railway.app/privacy-policy')
						}
					/>
					<List.Item
						title='Terms of service'
						onPress={() =>
							Linking.openURL('https://booknex.up.railway.app/terms-of-service')
						}
					/>

					<List.Item
						title='Community chat'
						onPress={() => Linking.openURL('https://t.me/boknex')}
					/>
					<List.Item
						title={`Donate`}
						description={`Support the development of the app`}
						onPress={() =>
							Linking.openURL('https://boosty.to/booknex-app/donate')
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
