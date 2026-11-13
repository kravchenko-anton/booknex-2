'use client'

import * as React from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/components/ui/card'
import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig
} from '@/components/ui/chart'

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from '@radix-ui/react-select'
import { Color } from '@/shared/colors'

const chartConfig = {
	readingTimeMin: {
		label: 'Reading Time (min)',
		color: Color.primary
	},
	pagesRead: {
		label: 'Pages Read',
		color: Color.success
	},
	progressDelta: {
		label: 'Progress Delta',
		color: Color.warning
	}
} satisfies ChartConfig

export const ActivityChart = ({
	chartData
}: {
	chartData: {
		date: string
		readingTimeMin: number
		pagesRead: number
		progressDelta: number
	}[]
}) => {
	const [timeRange, setTimeRange] = React.useState('90d')
	const filteredData = chartData.filter(item => {
		const date = new Date(item.date)
		const now = new Date()
		let daysToSubtract = 90
		if (timeRange === '30d') {
			daysToSubtract = 30
		} else if (timeRange === '7d') {
			daysToSubtract = 7
		}
		now.setDate(now.getDate() - daysToSubtract)
		return date >= now
	})
	return (
		<Card>
			<CardHeader className='border-bordered flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row'>
				<div className='grid flex-1 gap-1 text-center sm:text-left'>
					<CardTitle>Area Chart - Interactive</CardTitle>
					<CardDescription>
						Showing total reading time, pages read and progress delta
					</CardDescription>
				</div>
				<Select value={timeRange} onValueChange={setTimeRange}>
					<SelectTrigger
						className='w-[160px] rounded-lg sm:ml-auto'
						aria-label='Select a value'>
						<SelectValue placeholder='Last 3 months' />
					</SelectTrigger>
					<SelectContent className='rounded-xl'>
						<SelectItem value='90d' className='rounded-lg'>
							Last 3 months
						</SelectItem>
						<SelectItem value='30d' className='rounded-lg'>
							Last 30 days
						</SelectItem>
						<SelectItem value='7d' className='rounded-lg'>
							Last 7 days
						</SelectItem>
					</SelectContent>
				</Select>
			</CardHeader>
			<CardContent className='px-2 pt-4 sm:px-6 sm:pt-6'>
				<ChartContainer
					config={chartConfig}
					className='aspect-auto h-[250px] w-full'>
					<AreaChart data={filteredData}>
						<defs>
							<linearGradient id='color2' x1='0' y1='0' x2='0' y2='1'>
								<stop offset='5%' stopColor={'#6E6E70'} stopOpacity={0.9} />
								<stop offset='95%' stopColor={'#28282A'} stopOpacity={0.1} />
							</linearGradient>
							<linearGradient id='color1' x1='0' y1='0' x2='0' y2='1'>
								<stop offset='5%' stopColor={'#4B4B4E'} stopOpacity={0.9} />
								<stop offset='95%' stopColor={'#28282A'} stopOpacity={0.1} />
							</linearGradient>
							<linearGradient id='color3' x1='0' y1='0' x2='0' y2='1'>
								<stop offset='5%' stopColor={'#6C6C6E'} stopOpacity={0.9} />
								<stop offset='95%' stopColor={'#28282A'} stopOpacity={0.1} />
							</linearGradient>
						</defs>
						<CartesianGrid vertical={false} />
						<XAxis
							dataKey='date'
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							minTickGap={32}
							tickFormatter={value => {
								const date = new Date(value)
								return date.toLocaleDateString('en-US', {
									month: 'short',
									day: 'numeric'
								})
							}}
						/>
						<ChartTooltip
							cursor={false}
							content={
								<ChartTooltipContent
									indicator='dot'
									labelFormatter={value =>
										new Date(value).toLocaleDateString('en-US', {
											month: 'short',
											day: 'numeric'
										})
									}
								/>
							}
						/>
						<Area
							dataKey='readingTimeMin'
							type='natural'
							fill='url(#color1)'
							stroke={'#CBCBCD'}
							stackId='a'
						/>
						<Area
							dataKey='pagesRead'
							type='natural'
							fill='url(#color2)'
							stroke={'#CBCBCD'}
							stackId='a'
						/>
						<Area
							dataKey='progressDelta'
							type='natural'
							fill='url(#color3)'
							stroke={'#CBCBCD'}
							stackId='a'
						/>
						<ChartLegend content={<ChartLegendContent />} />
					</AreaChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
