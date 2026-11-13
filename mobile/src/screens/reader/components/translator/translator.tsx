import api from '@/api'
import type { ThemePackType } from '@/screens/reader/components/reader-customization/theme-pack'
import { Title } from '@/ui'
import { globalErrors } from '@/shared/errors'
import { errorCatch } from '@/shared/helpers/catch-error'
import { reportError } from '@/utils/error-tracking'
import { haptics } from '@/utils/haptics'
import { trackEvent } from '@/utils/posthog'
import {
	BottomSheetBackdrop,
	BottomSheetModal,
	BottomSheetScrollView
} from '@gorhom/bottom-sheet'
import { Color } from '@/shared/colors'
import { useMutation } from '@tanstack/react-query'
import { type FC, type RefObject, useEffect, useRef } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { ReduceMotion } from 'react-native-reanimated'

export interface TranslateRequest {
	id: number
	text: string
	targetLang: string
}

interface TranslationResult {
	text: string
	detectedSourceLang: string
}

export interface TranslatorProperties {
	sheetRef: RefObject<BottomSheetModal>
	colorScheme: ThemePackType
	request: TranslateRequest | null
}

export const Translator: FC<TranslatorProperties> = ({
	sheetRef,
	colorScheme,
	request
}) => {
	const textColor = colorScheme.colorPalette.text
	const { mutate, isPending, data, isError, error, variables } = useMutation({
		mutationKey: ['translate-text'],
		mutationFn: async (payload: TranslateRequest) => {
			const response = await api.reading.translate({
				text: payload.text,
				targetLang: payload.targetLang,
				context: payload.text
			})
			return response.data as unknown as TranslationResult
		}
	})

	useEffect(() => {
		if (!request?.text) return
		mutate(request)
	}, [mutate, request])

	const showingThisRequest = variables?.id === request?.id
	const translation = showingThisRequest ? data?.text : undefined
	const failed = showingThisRequest && isError
	const notifiedRequestIdRef = useRef<number | null>(null)

	useEffect(() => {
		if (!request?.id || !showingThisRequest || isPending) return
		if (notifiedRequestIdRef.current === request.id) return
		if (failed) {
			notifiedRequestIdRef.current = request.id
			trackEvent('text_translation_failed', {
				target_lang: request.targetLang,
				text_length: request.text.trim().length,
				error_message: errorCatch(error)
			})
			reportError(error, {
				scope: 'reader:translate',
				action: 'Translate selected text'
			})
			haptics.error()
			return
		}
		if (translation) {
			notifiedRequestIdRef.current = request.id
			trackEvent('text_translation_succeeded', {
				target_lang: request.targetLang,
				detected_source_lang: data?.detectedSourceLang,
				text_length: request.text.trim().length
			})
			haptics.success()
		}
	}, [
		data?.detectedSourceLang,
		error,
		failed,
		isPending,
		request?.id,
		request?.targetLang,
		request?.text,
		showingThisRequest,
		translation
	])

	return (
		<BottomSheetModal
			overrideReduceMotion={ReduceMotion.Never}
			enableDynamicSizing={false}
			enableContentPanningGesture
			enableHandlePanningGesture
			enablePanDownToClose
			enableOverDrag
			index={0}
			snapPoints={['42%']}
			ref={sheetRef}
			handleIndicatorStyle={{ backgroundColor: textColor }}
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
					{...backdropProperties}
					disappearsOnIndex={-1}
					appearsOnIndex={0}
					pressBehavior='close'
				/>
			)}>
			<BottomSheetScrollView
				contentContainerStyle={{
					paddingHorizontal: 20,
					paddingBottom: 28
				}}>
				<Title color={textColor} size='xl' weight='bold' numberOfLines={1}>
					Translate
				</Title>
				<Text
					style={{
						marginTop: 14,
						fontFamily: 'SpaceGrotesk-Regular',
						fontSize: 14,
						lineHeight: 20,
						color: textColor,
						opacity: 0.65
					}}>
					{request?.text}
				</Text>
				<View
					style={{
						height: 1,
						marginVertical: 16,
						backgroundColor: colorScheme.colorPalette.background.lighter
					}}
				/>
				{isPending || !showingThisRequest ? (
					<ActivityIndicator color={colorScheme.colorPalette.primary} />
				) : failed ? (
					<Title color={textColor} size='md' weight='regular' numberOfLines={4}>
						{__DEV__ ? errorCatch(error) : globalErrors.somethingWrong}
					</Title>
				) : (
					<Text
						style={{
							fontFamily: 'SpaceGrotesk-Medium',
							fontSize: 17,
							lineHeight: 24,
							color: textColor
						}}>
						{translation}
					</Text>
				)}
			</BottomSheetScrollView>
		</BottomSheetModal>
	)
}
