import { AnimatedPress, Title } from '@/ui'
import { Minus, Plus } from '@/shared/icons/react-native'
import type { FC } from 'react'
import { View } from 'react-native'

import { fontSizeSettings } from '@/screens/reader/components/reader-customization/customization-store'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'

interface FontSizeSettingsProperties {
	activeFontSize: number
	changeFontSize: (size: number) => void
	colorScheme: ThemePackType
}

export const FontSizeSettings: FC<FontSizeSettingsProperties> = ({
	changeFontSize,
	activeFontSize,
	colorScheme
}) => {
	const atMin = activeFontSize === fontSizeSettings.min
	const atMax = activeFontSize === fontSizeSettings.max

	return (
		<View className='my-1.5 flex-row items-center justify-between px-3'>
			<Title
				weight='semiBold'
				size={'xxl'}
				color={colorScheme.colorPalette.text}>
				Font size
			</Title>
			<View
				className='flex-row items-center overflow-hidden'
				style={{
					backgroundColor: colorScheme.colorPalette.background.lighter,
					borderRadius: 999
				}}>
				<AnimatedPress
					haptic='selection'
					pressScale={0.88}
					pressTranslateY={0.5}
					disabled={atMin}
					style={{
						width: 44,
						height: 36,
						alignItems: 'center',
						justifyContent: 'center',
						opacity: atMin ? 0.35 : 1
					}}
					onPress={() => changeFontSize(activeFontSize - 2)}>
					<Minus
						width={22}
						height={22}
						color={colorScheme.colorPalette.text}
						strokeWidth={2.2}
					/>
				</AnimatedPress>
				<View
					style={{
						width: 1,
						height: 18,
						backgroundColor: colorScheme.colorPalette.background.normal
					}}
				/>
				<AnimatedPress
					haptic='selection'
					pressScale={0.88}
					pressTranslateY={0.5}
					disabled={atMax}
					style={{
						width: 44,
						height: 36,
						alignItems: 'center',
						justifyContent: 'center',
						opacity: atMax ? 0.35 : 1
					}}
					onPress={() => changeFontSize(activeFontSize + 2)}>
					<Plus
						width={22}
						height={22}
						color={colorScheme.colorPalette.text}
						strokeWidth={2.2}
					/>
				</AnimatedPress>
			</View>
		</View>
	)
}
