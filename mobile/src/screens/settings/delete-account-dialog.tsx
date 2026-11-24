import type { RouteProperties } from '@/navigation/navigation-types'
import { useAuthStore } from '@/screens/auth/store/auth-store'
import { Color } from '@/shared/colors'
import { Trash } from '@/shared/icons/react-native'
import { Button, Title } from '@/ui'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Modal as DefaultModal, Platform, View } from 'react-native'
import { useShallow } from 'zustand/react/shallow'

const DeleteAccountAlert = ({ navigation }: RouteProperties) => {
	const queryClient = useQueryClient()
	const [isDeleting, setIsDeleting] = useState(false)
	const { deleteAccount, lastAuthProvider } = useAuthStore(
		useShallow(state => ({
			deleteAccount: state.deleteAccount,
			lastAuthProvider: state.lastAuthProvider
		}))
	)

	const handleConfirmDelete = async () => {
		if (isDeleting) return
		setIsDeleting(true)
		try {
			let authorizationCode: string | undefined
			if (Platform.OS === 'ios' && lastAuthProvider === 'apple') {
				try {
					const AppleAuthentication = await import('expo-apple-authentication')
					const isAvailable = await AppleAuthentication.isAvailableAsync()
					if (isAvailable) {
						const credential = await AppleAuthentication.signInAsync()
						authorizationCode = credential.authorizationCode ?? undefined
					}
				} catch {
					// Proceed with stored token or server-side account deletion even if
					// user skips the optional Apple re-auth prompt.
				}
			}

			const deleted = await deleteAccount(authorizationCode)
			if (deleted) {
				queryClient.clear()
				navigation?.goBack()
			}
		} finally {
			setIsDeleting(false)
		}
	}

	const handleClose = () => {
		if (!isDeleting) {
			navigation?.goBack()
		}
	}

	return (
		<DefaultModal
			transparent
			statusBarTranslucent
			visible
			animationType='fade'
			style={{
				backgroundColor: `${Color.background}99`
			}}
			onRequestClose={handleClose}>
			<View
				className='flex-1 items-center justify-center'
				style={{
					backgroundColor: `${Color.background}99`
				}}
				onTouchStart={handleClose}>
				<View
					className='bg-muted border-bordered z-50 w-10/12 items-center rounded-md border-[1px] p-4'
					onTouchStart={event => event.stopPropagation()}>
					<Trash className='mt-2' width={38} height={38} color={Color.danger} />
					<Title
						center
						size='lg'
						color={Color.white}
						className='mt-2 px-2'
						weight='semiBold'>
						Delete account permanently?
					</Title>
					<Title
						center
						size='sm'
						color={Color.gray}
						className='mb-2 mt-1.5 px-2'
						weight='light'
						numberOfLines={6}>
						This permanently deletes your Booknext profile, reading history,
						goals, highlights, impressions, and private uploaded EPUB files, and
						revokes Sign in with Apple access. This action cannot be undone.
					</Title>

					<Button
						className='mt-4 w-full'
						variant='danger'
						haptic='warning'
						size='md'
						isLoading={isDeleting}
						disabled={isDeleting}
						onPress={() => void handleConfirmDelete()}>
						Delete account
					</Button>
					<Button
						className='mt-2 w-full'
						variant='foreground'
						haptic='light'
						size='md'
						disabled={isDeleting}
						onPress={handleClose}>
						Cancel
					</Button>
				</View>
			</View>
		</DefaultModal>
	)
}

export default DeleteAccountAlert
