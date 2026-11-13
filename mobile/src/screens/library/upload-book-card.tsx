import { AnimatedPress, Button, Title } from '@/ui'
import { Color } from '@/shared/colors'
import { ChevronRight, HardDriveUpload, Plus } from '@/shared/icons/react-native'
import type { FC } from 'react'
import { ActivityIndicator, View } from 'react-native'

interface UploadBookCardProperties {
	onPress: () => void
	isUploading: boolean
}

export const UploadBookCard: FC<UploadBookCardProperties> = ({
	onPress,
	isUploading
}) => (
	<AnimatedPress
		haptic='light'
		pressScale={0.98}
		pressTranslateY={1}
		onPress={onPress}
		disabled={isUploading}
		className='bg-foreground border-bordered mx-2 mb-6 mt-4 rounded-2xl border-[1px] px-4 py-4'>
		<View className='flex-row items-center justify-between'>
			<View className='flex-1 flex-row items-center pr-3'>
				<View className='bg-muted border-bordered mr-3 h-11 w-11 items-center justify-center rounded-xl border'>
					<HardDriveUpload
						width={22}
						height={22}
						color={Color.white}
						stroke={Color.white}
					/>
				</View>
				<View className='flex-1'>
					<Title size='lg' color={Color.white} weight='semiBold'>
						Add your own book
					</Title>
					<Title size='sm' color={Color.gray} weight='regular'>
						Personal EPUB library
					</Title>
				</View>
			</View>

			{isUploading ? (
				<ActivityIndicator color={Color.white} />
			) : (
				<View className='flex-row items-center gap-1'>
					<Title size='sm' color={Color.gray} weight='medium'>
						Upload
					</Title>
					<ChevronRight width={16} height={16} stroke={Color.gray} />
				</View>
			)}
		</View>

		<Title
			weight='regular'
			className='mb-3 mt-3'
			numberOfLines={2}
			size='sm'
			color={Color.gray}>
			Import any EPUB file from your device and open it right away in the HTML
			reader
		</Title>

		<View className='flex-row items-center justify-between'>
			<View className='flex-row items-center gap-2'>
				<View className='bg-muted border-bordered rounded-lg border px-2.5 py-1'>
					<Title size='sm' color={Color.gray} weight='medium'>
						EPUB
					</Title>
				</View>
				<View className='bg-muted border-bordered rounded-lg border px-2.5 py-1'>
					<Title size='sm' color={Color.gray} weight='medium'>
						HTML Reader
					</Title>
				</View>
			</View>

			<Button
				variant='primary'
				size='sm'
				icon={Plus}
				isLoading={isUploading}
				onPress={onPress}>
				Choose EPUB
			</Button>
		</View>
	</AnimatedPress>
)
