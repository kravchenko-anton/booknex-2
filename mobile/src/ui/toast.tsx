import { fontSettings } from '@/ui/title/settings'
import { Color } from '@/shared/colors'
import { OkHandEmoji, ThumbDownEmoji } from '@/shared/icons/react-native'
import type { FC } from 'react'
import { Text, View } from 'react-native'
import RnToast, { type ToastConfigParams } from 'react-native-toast-message'

const ToastCard = ({
	text1,
	icon: Icon
}: {
	text1?: string
	icon: FC<{ width: number; height: number }>
}) => (
	<View className='bg-muted border-bordered h-9 w-64 flex-row items-center justify-center gap-2 rounded-[10px] border'>
		<Icon width={20} height={20} />
		<Text
			numberOfLines={1}
			style={{
				color: Color.white,
				fontSize: 14,
				fontFamily: fontSettings.regular,
				maxWidth: 210
			}}>
			{text1}
		</Text>
	</View>
)

const Toast: FC = () => (
	<RnToast
		config={{
			success: ({ text1 }: ToastConfigParams<unknown>) => (
				<ToastCard text1={text1} icon={OkHandEmoji} />
			),
			error: ({ text1 }: ToastConfigParams<unknown>) => (
				<ToastCard text1={text1} icon={ThumbDownEmoji} />
			),
			info: ({ text1 }: ToastConfigParams<unknown>) => (
				<ToastCard text1={text1} icon={OkHandEmoji} />
			)
		}}
	/>
)

export default Toast
