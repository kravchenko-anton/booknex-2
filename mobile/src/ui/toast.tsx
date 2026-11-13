import { Color } from '@/shared/colors'
import { OkHandEmoji, ThumbDownEmoji } from '@/shared/icons/react-native'
import { fontSettings } from '@/ui/title/settings'
import type { FC } from 'react'
import { Text, View } from 'react-native'
import RnToast, { type ToastConfigParams } from 'react-native-toast-message'

type ToastVariant = 'error' | 'success' | 'info'

const variantBorderColor: Record<ToastVariant, string> = {
	error: 'rgba(220, 63, 65, 0.55)',
	success: 'rgba(76, 175, 80, 0.45)',
	info: Color.bordered
}

const ToastCard = ({
	text1,
	text2,
	variant,
	icon: Icon
}: {
	text1?: string
	text2?: string
	variant: ToastVariant
	icon: FC<{ width: number; height: number }>
}) => (
	<View
		accessibilityRole={variant === 'error' ? 'alert' : 'text'}
		style={{
			minWidth: 220,
			maxWidth: '90%',
			minHeight: 44,
			paddingHorizontal: 14,
			paddingVertical: 10,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: variantBorderColor[variant],
			backgroundColor: Color.muted,
			flexDirection: 'row',
			alignItems: 'center',
			gap: 10,
			marginHorizontal: 16,
			shadowColor: '#000000',
			shadowOffset: { width: 0, height: 6 },
			shadowOpacity: 0.35,
			shadowRadius: 12,
			elevation: 8
		}}>
		<View style={{ flexShrink: 0 }}>
			<Icon width={20} height={20} />
		</View>
		<View style={{ flexShrink: 1, gap: 2 }}>
			{text1 ? (
				<Text
					numberOfLines={3}
					style={{
						color: Color.white,
						fontSize: 14,
						lineHeight: 19,
						fontFamily: fontSettings.regular,
						flexShrink: 1
					}}>
					{text1}
				</Text>
			) : null}
			{text2 ? (
				<Text
					numberOfLines={2}
					style={{
						color: Color.gray,
						fontSize: 12,
						lineHeight: 16,
						fontFamily: fontSettings.regular,
						flexShrink: 1
					}}>
					{text2}
				</Text>
			) : null}
		</View>
	</View>
)

const Toast: FC = () => (
	<RnToast
		config={{
			success: ({ text1, text2 }: ToastConfigParams<unknown>) => (
				<ToastCard
					text1={text1}
					text2={text2}
					variant='success'
					icon={OkHandEmoji}
				/>
			),
			error: ({ text1, text2 }: ToastConfigParams<unknown>) => (
				<ToastCard
					text1={text1}
					text2={text2}
					variant='error'
					icon={ThumbDownEmoji}
				/>
			),
			info: ({ text1, text2 }: ToastConfigParams<unknown>) => (
				<ToastCard
					text1={text1}
					text2={text2}
					variant='info'
					icon={OkHandEmoji}
				/>
			)
		}}
	/>
)

export default Toast
