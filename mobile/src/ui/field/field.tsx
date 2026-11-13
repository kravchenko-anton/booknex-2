import { cn } from '@/utils'
import { Color, InnerColor } from '@/shared/colors'
import React from 'react'
import type { Path, PathValue } from 'react-hook-form'
import { Controller } from 'react-hook-form'
import { TextInput, View } from 'react-native'
import Title from '../title/title'
import { fontSettings } from '../title/settings'
import { settings } from './settings'
import type { FieldProperties } from './types'

const Field = <T extends Record<string, any>>({
	variant = 'foreground',
	icon: Icon,
	className = '',
	style = {},
	placeholderTextColor = Color.gray,
	isArea = false,
	...properties
}: FieldProperties<T>) => (
	<Controller
		control={properties.control}
		name={properties.name}
		defaultValue={properties.defaultValue as PathValue<T, Path<T>>}
		render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
			<>
				<View
					style={[{ minHeight: isArea ? undefined : 56 }, style]}
					className={cn(
						'relative my-1.5 w-full justify-center rounded-lg border-[1px] border-transparent px-3',
						error && 'border-danger',
						Icon && 'pl-12',
						settings.colors[variant],
						className
					)}>
					<TextInput
						renderToHardwareTextureAndroid
						autoCapitalize='none'
						placeholderTextColor={placeholderTextColor}
						defaultValue={properties.defaultValue}
						value={value}
						keyboardAppearance='dark'
						multiline={isArea}
						style={{
							fontFamily: fontSettings.bold,
							color: InnerColor[variant],
							fontSize: 17,
							height: isArea ? 140 : 56,
							paddingVertical: isArea ? 14 : 0,
							textAlignVertical: isArea ? 'top' : 'center'
						}}
						onBlur={onBlur}
						onChangeText={onChange}
						{...properties}
					/>
					{Icon ? (
						<View
							pointerEvents='none'
							style={{
								position: 'absolute',
								left: 14,
								top: 0,
								bottom: 0,
								justifyContent: 'center'
							}}>
							<Icon width={22} color={Color.gray} height={22} />
						</View>
					) : null}
				</View>
				{error ? (
					<Title color={Color.danger} size={'md'}>
						{error.message ?? 'error!'}
					</Title>
				) : null}
			</>
		)}
	/>
)

export default Field
