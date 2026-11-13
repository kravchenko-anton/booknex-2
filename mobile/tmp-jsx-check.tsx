import { View, Pressable } from 'react-native'

export function Box() {
	return (
		<View className='flex-1 items-center justify-center'>
			<Pressable className='flex-row items-center justify-center bg-foreground'>
				<View />
			</Pressable>
		</View>
	)
}
