import { useTypedNavigation } from '@/hooks'
import { GoalSelectModal } from '@/screens/profile/goal-select'
import { useStatisticsWithSync } from '@/screens/profile/useStatisticsWithSync'
import { formatCompactFocusTime } from '@/screens/reader/functions/focus-store'
import {
	getEffectiveFocusStats,
	useReadingProgressStore
} from '@/screens/reader/functions/useReadingProgress/progress-store'
import { AnimatedPress, Button, Loader, ScrollLayout, Title } from '@/ui'
import * as Header from '@/ui/header/header'
import { FireworksCelebration } from '@/ui/fireworks/fireworks-celebration'
import { CircularProgressBar } from '@/ui/progress-bar/circular-progress-bar'
import { cn } from '@/utils'
import {
	getDailyGoalCelebrationKey,
	useDailyGoalCelebrationStore
} from '@/utils/daily-goal-celebration'
import { haptics } from '@/utils/haptics'
import type { BottomSheetModal } from '@gorhom/bottom-sheet'
import { useIsFocused } from '@react-navigation/native'
import { Color } from '@/shared/colors'
import { fromMsToMinutes } from '@/shared/utils/numberConvertor'
import {
	Settings as SettingsIcon,
	Star,
	Target
} from '@/shared/icons/react-native'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import Animated, {
	ReduceMotion,
	useAnimatedStyle,
	useSharedValue,
	withSequence,
	withSpring,
	withTiming
} from 'react-native-reanimated'

const formatGoalMinutes = (ms: number, goalMinutes: number) => {
	if (ms <= 0) return '0'
	const minutes = fromMsToMinutes(ms)
	if (minutes < 1) return Math.max(0.1, minutes).toFixed(1)
	if (minutes < goalMinutes) return String(Math.floor(minutes))
	return String(Math.round(minutes))
}

const Profile = () => {
	const sheetReference = useRef<BottomSheetModal>(null)
	const { statistic, refetch } = useStatisticsWithSync()
	const { navigate } = useTypedNavigation()
	const isFocused = useIsFocused()
	const lastProfileKey = useDailyGoalCelebrationStore(
		state => state.lastProfileKey
	)
	const markProfileCelebrated = useDailyGoalCelebrationStore(
		state => state.markProfileCelebrated
	)
	const [celebrationState, setCelebrationState] = useState({
		visible: false,
		triggerKey: 0
	})
	const ringPopScale = useSharedValue(1)

	const todayProgress = statistic?.progressByCurrentWeek?.find(
		item => item.isCurrentDay
	)
	const goalMinutes = statistic?.goalMinutes || 10
	const isTodayCompleted = (todayProgress?.dayProgress || 0) >= 100
	const celebrationKey = getDailyGoalCelebrationKey(goalMinutes)

	const launchCelebration = useCallback(() => {
		haptics.celebrate()
		ringPopScale.value = withSequence(
			withTiming(1.05, { duration: 110, reduceMotion: ReduceMotion.Never }),
			withSpring(1, {
				mass: 0.7,
				stiffness: 260,
				damping: 14,
				reduceMotion: ReduceMotion.Never
			})
		)
		setCelebrationState(previous => ({
			visible: true,
			triggerKey: previous.triggerKey + 1
		}))
	}, [ringPopScale])

	useEffect(() => {
		if (!isFocused || !statistic || !isTodayCompleted) return
		if (lastProfileKey === celebrationKey) return
		markProfileCelebrated(celebrationKey)
		launchCelebration()
	}, [
		celebrationKey,
		isFocused,
		isTodayCompleted,
		lastProfileKey,
		launchCelebration,
		markProfileCelebrated,
		statistic
	])

	const ringAnimatedStyle = useAnimatedStyle(() => ({
		transform: [{ scale: ringPopScale.value }]
	}))

	const streakCount = statistic?.userSteak ?? 0
	const streakLabel =
		streakCount === 1 ? '1 day' : `${streakCount} days`

	const unsyncedHistory = useReadingProgressStore(state => state.history)
	const focusStatsCache = useReadingProgressStore(
		state => state.focusStatsCache
	)
	const focusStats = getEffectiveFocusStats(
		statistic,
		focusStatsCache,
		unsyncedHistory
	)
	const focusPeriods = [
		{ key: 'today', label: 'Today', data: focusStats.today },
		{ key: 'week', label: 'This week', data: focusStats.week },
		{ key: 'allTime', label: 'All time', data: focusStats.allTime }
	] as const

	return (
		<>
			<Header.Head>
				<Header.Logo className='pl-2' />
				<Header.Icon
					className='pr-2'
					icon={SettingsIcon}
					onPress={() => navigate('Settings')}
				/>
			</Header.Head>
			{statistic ? (
				<ScrollLayout
					edges={['left', 'right']}
					className='px-2'
					refreshControl={
						<RefreshControl
							refreshing={false}
							tintColor={Color.white}
							onRefresh={() => {
								haptics.light()
								refetch()
							}}
						/>
					}>
					<GoalSelectModal
						sheetRef={sheetReference}
						currentGoal={goalMinutes}
						refetch={() => refetch()}
					/>
					<View className='bg-foreground border-bordered mt-4 rounded-lg border-[1px] p-2'>
						<View className='mx-2 mb-6'>
							<Title center weight='bold' color={Color.white} size='xxl'>
								Daily goal
							</Title>
							<Title
								center
								numberOfLines={2}
								weight='bold'
								color={Color.gray}
								size='sm'>
								Focus at least {goalMinutes} minutes a day to keep your progress
							</Title>
						</View>
						<Animated.View style={[ringAnimatedStyle, { alignSelf: 'center', marginBottom: -32 }]}>
							<CircularProgressBar
								size={200}
								width={7}
								backgroundWidth={7}
								tintColor={Color.success}
								fillLineCap='round'
								lineCap='round'
								backgroundColor={Color.bordered}
								arcSweepAngle={240}
								rotation={240}
								fill={todayProgress?.dayProgress || 0}>
								{() => (
									<View className=' -mt-10'>
										<Title
											center
											weight='bold'
											color={Color.white}
											size='xxxl'
											className='mb-0.5'>
											{formatGoalMinutes(
												todayProgress?.readingTimeMs || 0,
												goalMinutes
											)}
										</Title>
										<Title center weight='bold' color={Color.gray} size='sm'>
											of {goalMinutes} focus minutes
										</Title>
									</View>
								)}
							</CircularProgressBar>
						</Animated.View>

						{isTodayCompleted ? (
							<AnimatedPress
								haptic={false}
								pressScale={0.96}
								pressTranslateY={1}
								onPress={launchCelebration}
								className='mx-auto mb-4 mt-1 flex-row items-center gap-1.5 rounded-full border px-3 py-1'
								style={{
									backgroundColor: 'rgba(76, 175, 80, 0.14)',
									borderColor: 'rgba(76, 175, 80, 0.45)'
								}}>
								<Star width={13} height={13} stroke='#FFD166' fill='#FFD166' />
								<Title 
								className='ml-2'
								weight='bold' size='ssm' color={Color.success}>
									Goal completed today
								</Title>
							</AnimatedPress>
						) : null}

						<View className='flex-row items-center justify-between gap-2'>
							{statistic.progressByCurrentWeek?.map(item => {
								const isDayCompleted = item.dayProgress >= 100
								return (
									<View key={item.day}>
										{item.isCurrentDay ? (
											<View className='border-b-2 border-white pb-2 pt-2'>
												<CircularProgressBar
													size={32}
													fill={item.dayProgress}
													width={2}
													fillLineCap='round'
													backgroundWidth={2}
													lineCap='round'
													rotation={-90}
													tintColor={
														isDayCompleted ? Color.success : Color.white
													}
													backgroundColor={
														isDayCompleted ? Color.transparent : Color.bordered
													}
													style={{
														borderRadius: 1000,
														backgroundColor: isDayCompleted
															? Color.success
															: Color.transparent
													}}>
													{() => (
														<Title
															weight='bold'
															color='white'
															size='sm'
															className='mb-0.5'>
															{item.day.slice(0, 1)}
														</Title>
													)}
												</CircularProgressBar>
											</View>
										) : (
											<View
												className={cn(
													` h-[32px] w-[32px] flex-row items-center  justify-center rounded-full`,
													isDayCompleted ? 'bg-success' : 'bg-bordered'
												)}>
												<Title
													className='mb-0.5'
													weight='bold'
													color={Color.white}
													size='sm'>
													{item.day.slice(0, 1)}
												</Title>
											</View>
										)}
									</View>
								)
							})}
						</View>
						<Title
							weight='bold'
							color={isTodayCompleted && streakCount > 0 ? Color.success : Color.gray}
							numberOfLines={2}
							size='sm'
							className='mx-auto mt-2'>
							Streak: {streakLabel}
						</Title>
						<View className='mb-4 pt-4'>
							<Title
								weight='bold'
								color={Color.gray}
								numberOfLines={2}
								size='sm'
								className='border-l-bordered border-l-2 pl-2 '>
								bob: “ {statistic.pepTalk} ”
							</Title>
						</View>

						<View className='flex-row justify-center'>
							<Button
								variant='foreground'
								className='mb-2'
								size={'sm'}
								onPress={() => sheetReference.current?.present()}>
								Adjust goal
							</Button>
						</View>
					</View>

					<View className='bg-foreground border-bordered mb-6 mt-3 rounded-lg border-[1px] p-3'>
						<View className='mb-2.5 flex-row items-center justify-between'>
							<View className='flex-row items-center gap-2'>
								<Target width={18} height={18} color={Color.success} />
								<View>
									<Title weight='bold' color={Color.white} size='md'>
										Focus ratio
									</Title>
									<Title weight='medium' color={Color.gray} size='ssm'>
										Focused reading vs total time in reader
									</Title>
								</View>
							</View>
							<View
								className='rounded-full border px-2.5 py-1'
								style={{
									backgroundColor: 'rgba(76, 175, 80, 0.14)',
									borderColor: 'rgba(76, 175, 80, 0.4)'
								}}>
								<Title weight='bold' size='ssm' color={Color.success}>
									{focusStats.today.totalTimeMs > 0
										? `${focusStats.today.focusPercentage}% today`
										: 'No data yet'}
								</Title>
							</View>
						</View>

						<View className='bg-bordered mb-3 h-2 w-full overflow-hidden rounded-full'>
							<View
								className='bg-success h-full rounded-full'
								style={{
									width: `${Math.min(100, Math.max(0, focusStats.today.focusPercentage))}%`
								}}
							/>
						</View>

						<View className='flex-row gap-2'>
							{focusPeriods.map(period => (
								<View
									key={period.key}
									className='border-bordered flex-1 rounded-md border p-2.5'>
									<Title weight='bold' color={Color.gray} size='ssm'>
										{period.label}
									</Title>
									<Title
										weight='bold'
										color={
											period.data.focusPercentage >= 70
												? Color.success
												: Color.white
										}
										size='xl'
										className='mt-0.5'>
										{period.data.totalTimeMs > 0
											? `${period.data.focusPercentage}%`
											: '0%'}
									</Title>
									<Title
										weight='medium'
										color={Color.gray}
										size='ssm'
										numberOfLines={1}
										className='mt-0.5'>
										{formatCompactFocusTime(period.data.focusTimeMs)} /{' '}
										{formatCompactFocusTime(period.data.totalTimeMs)}
									</Title>
								</View>
							))}
						</View>

						<Title
							weight='medium'
							color={Color.gray}
							size='ssm'
							numberOfLines={2}
							className='mt-2.5'>
							Only Focus Mode time counts toward books, goals, and streaks. Total
							time stays tracked for your focus percentage.
						</Title>
					</View>
				</ScrollLayout>
			) : (
				<Loader />
			)}
			<FireworksCelebration
				visible={celebrationState.visible}
				triggerKey={celebrationState.triggerKey}
				title='Daily goal completed!'
				subtitle={`${goalMinutes} min today · Streak: ${streakLabel}`}
				showBanner
				onFinish={() =>
					setCelebrationState(previous => ({ ...previous, visible: false }))
				}
			/>
		</>
	)
}

export default Profile
