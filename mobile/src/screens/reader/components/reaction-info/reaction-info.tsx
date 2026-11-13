import api from '@/api'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import type { ReactionByBookOutput, UpdateReaction } from '@/shared/api-client'
import { Color } from '@/shared/colors'
import { Share, Trash } from '@/shared/icons/react-native'
import { reactions } from '@/shared/reactions'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { Title } from '@/ui'
import SelectItem from '@/ui/select-list/select-list-item'
import { SvgButton } from '@/ui/svg-button/svg-button'
import { haptics } from '@/utils/haptics'
import { trackMetric } from '@/utils/metrics'
import { trackEvent } from '@/utils/posthog'
import { shareReaction } from '@/utils/share-text'
import { errorToast } from '@/utils/toast'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import React, { type FC, type RefObject } from 'react'
import { View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { ReduceMotion } from 'react-native-reanimated'

export interface ReactionModalProperties {
	sheetRef: RefObject<BottomSheetModal>
	colorScheme: ThemePackType
	slug: string
	activeReactionPressed: ReactionByBookOutput | null
}

export const ReactionInfo: FC<ReactionModalProperties> = ({
	sheetRef,
	activeReactionPressed,
	colorScheme,
	slug
}) => {
	const queryClient = useQueryClient()
	const {
		mutateAsync: removeReactionMutation,
		isPending: removeReactionLoading
	} = useMutation({
		mutationKey: MutationKeys.reaction.remove,
		mutationFn: (id: string) => api.reaction.remove(id)
	})
	const removeReaction = (id: string) => {
		if (removeReactionLoading) return
		void removeReactionMutation(id)
			.then(async () => {
				haptics.light()
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.reaction.bySlug(slug)
				})
				trackEvent('reaction_deleted', { book_slug: slug, reaction_id: id })
				trackMetric('remove-reaction', 1, { book_slug: slug }, { skipPostHog: true })
				sheetRef.current?.close()
			})
			.catch(error => {
				errorToast(error, {
					scope: 'reader:remove-reaction',
					action: 'Delete reaction',
					extra: { id, slug }
				})
			})
	}

	const {
		mutateAsync: updateReactionMutation,
		isPending: updateReactionLoading
	} = useMutation({
		mutationKey: MutationKeys.reaction.update,
		mutationFn: (dto: UpdateReaction) => api.reaction.update(dto)
	})
	const updateReaction = (dto: UpdateReaction) => {
		if (updateReactionLoading) return
		void updateReactionMutation(dto)
			.then(async () => {
				haptics.success()
				await queryClient.invalidateQueries({
					queryKey: QueryKeys.reaction.bySlug(slug)
				})
				trackEvent('reaction_updated', {
					book_slug: slug,
					reaction_id: dto.id,
					reaction_type: dto.type
				})
				trackMetric(
					'update-reaction',
					1,
					{ book_slug: slug, reaction_type: dto.type },
					{ skipPostHog: true }
				)
				sheetRef.current?.close()
			})
			.catch(error => {
				errorToast(error, {
					scope: 'reader:update-reaction',
					action: 'Update reaction',
					extra: { slug, reactionId: dto.id }
				})
			})
	}

	return (
		<BottomSheetModal
			overrideReduceMotion={ReduceMotion.Never}
			enableDynamicSizing={false}
			enableContentPanningGesture
			enableHandlePanningGesture
			enablePanDownToClose
			enableOverDrag
			index={0}
			ref={sheetRef}
			snapPoints={[250]}
			handleIndicatorStyle={{ backgroundColor: colorScheme.colorPalette.text }}
			style={{
				borderColor: Color.bordered,
				borderWidth: 1,
				borderTopLeftRadius: 16,
				borderTopRightRadius: 16
			}}
			backgroundStyle={{
				backgroundColor: colorScheme.colorPalette.background.darker
			}}
			backdropComponent={backdropProperties => (
				<BottomSheetBackdrop
					disappearsOnIndex={-1}
					appearsOnIndex={0}
					{...backdropProperties}
					enableTouchThrough
				/>
			)}>
			<View className='mx-4'>
				<Title
					color={colorScheme.colorPalette.text}
					size={'xxl'}
					weight='bold'
					numberOfLines={2}>
					{activeReactionPressed?.text}
				</Title>
				<FlatList
					horizontal
					showsHorizontalScrollIndicator={false}
					data={reactions}
					className='border-b-2 pb-1 pt-2'
					style={{
						borderColor: colorScheme.colorPalette.background.lighter
					}}
					renderItem={({ item }) => (
						<SvgButton
							className='mb-1.5 mr-2 mt-2 px-3'
							altEmoji={item.altEmoji}
							title={item.title}
							svgUri={item.svg}
							size='sm'
							style={{
								borderColor: Color.transparent,
								backgroundColor:
									activeReactionPressed?.type === item.title
										? colorScheme.colorPalette.mark.hoverBackground
										: colorScheme.colorPalette.mark.background
							}}
							onPress={
								activeReactionPressed?.type === item.title
									? undefined
									: () => {
											if (!activeReactionPressed) return
											updateReaction({
												id: activeReactionPressed.id,
												type: item.title
											})
										}
							}
						/>
					)}
				/>
				<View className='mt-2'>
					<SelectItem
						icon={Share}
						title={'Share'}
						color={colorScheme.colorPalette.text}
						onPress={async () => {
							await shareReaction(String(activeReactionPressed?.text))
						}}
					/>
					<SelectItem
						icon={Trash}
						haptic='warning'
						color={colorScheme.colorPalette.text}
						disabled={removeReactionLoading || !activeReactionPressed}
						title={'Delete'}
						style={{
							opacity: removeReactionLoading || !activeReactionPressed ? 0.5 : 1
						}}
						onPress={() => {
							if (removeReactionLoading || !activeReactionPressed) return
							removeReaction(activeReactionPressed.id)
						}}
					/>
				</View>
			</View>
		</BottomSheetModal>
	)
}
