import api from '@/api'
import { Button, Title } from '@/ui'
import { haptics } from '@/utils/haptics'
import { syncPersonProperties, trackEvent } from '@/utils/posthog'
import { errorToast } from '@/utils/toast'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { useMutation } from '@tanstack/react-query'
import { Color } from '@/shared/colors'
import { MutationKeys } from '@/shared/utils/query-keys'
import type { FC, RefObject } from 'react'
import { View } from 'react-native'
import { ReduceMotion } from 'react-native-reanimated'
import { FlatList } from 'react-native-gesture-handler'

interface GoalSelectModalProperties {
	sheetRef: RefObject<BottomSheetModal>
	currentGoal: number
	refetch: () => void
}

const allowedGoals = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 180]

export const GoalSelectModal: FC<GoalSelectModalProperties> = ({
	sheetRef,
	currentGoal,
	refetch
}) => {
	const { mutateAsync: updateGoal, isPending: updateGoalLoading } = useMutation(
		{
			mutationKey: MutationKeys.user.adjustGoal,
			mutationFn: (goal: number) => api.user.adjustGoal(goal),
			onSuccess: () => {
				haptics.success()
				refetch()
			}
		}
	)
	return (
		<BottomSheetModal
			overrideReduceMotion={ReduceMotion.Never}
			enableDynamicSizing={false}
			enableContentPanningGesture
			enableHandlePanningGesture
			enablePanDownToClose
			enableOverDrag
			ref={sheetRef}
			snapPoints={[180]}
			handleIndicatorStyle={{ backgroundColor: Color.gray }}
			backgroundStyle={{
				backgroundColor: Color.foreground
			}}
			style={{
				borderColor: Color.bordered,
				borderWidth: 1,
				borderTopLeftRadius: 16,
				borderTopRightRadius: 16
			}}
			backdropComponent={backdropProperties => (
				<BottomSheetBackdrop
					disappearsOnIndex={-1}
					appearsOnIndex={0}
					{...backdropProperties}
					enableTouchThrough
				/>
			)}>
			<View className='mt-2 px-3'>
				<Title weight='bold' color={Color.white} size='md' className='mb-3'>
					Daily goal (minutes)
				</Title>
				<FlatList
					horizontal
					showsHorizontalScrollIndicator={false}
					data={allowedGoals}
					keyExtractor={goal => String(goal)}
					renderItem={({ item: goal }) => (
						<Button
							size='md'
							haptic='selection'
							variant={goal === currentGoal ? 'primary' : 'muted'}
							disabled={updateGoalLoading}
							className='mb-2 mr-3 rounded-lg px-6'
							onPress={() => {
								void updateGoal(goal)
									.then(() => {
										trackEvent('daily_goal_updated', {
											goal_minutes: goal,
											previous_goal_minutes: currentGoal
										})
										syncPersonProperties({ goal_minutes: goal })
										sheetRef.current?.close()
									})
									.catch(error => {
										errorToast(error, {
											scope: 'profile:update-goal',
											action: 'Update daily reading goal',
											extra: { goal }
										})
									})
							}}>
							{goal}
						</Button>
					)}
				/>
			</View>
		</BottomSheetModal>
	)
}
