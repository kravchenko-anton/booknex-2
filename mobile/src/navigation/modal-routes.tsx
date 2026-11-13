import DeleteAccountAlert from '@/screens/settings/delete-account-dialog'
import LogoutAlert from '@/screens/settings/logout-dialog'
import type { IRouteType } from './navigation-types'

export const modalRoutes: IRouteType[] = [
	{
		name: 'Logout',
		component: LogoutAlert
	},
	{
		name: 'DeleteAccount',
		component: DeleteAccountAlert
	}
]

export const fullScreenModalRoutes: IRouteType[] = []
