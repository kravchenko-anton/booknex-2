import { useTypedNavigation, useTypedRoute } from '@/hooks'
import { RatingSelect } from '@/screens/book-impression/rating-select'
import { TagsSelect } from '@/screens/book-impression/tags-select'

import api from '@/api'
import { Button, Field, Icon, ScrollView, Title } from '@/ui'
import { trackEvent } from '@/utils/posthog'
import { errorToast, successToast } from '@/utils/toast'
import type { ImpressionDto } from '@/shared/api-client'
import {
	ImpressionBookSchema,
	type ReviewBookType
} from '@/shared/validation/impression/impression.book.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Color } from '@/shared/colors'

import { Close } from '@/shared/icons/react-native'
import { FinishBook } from '@/shared/illustrations/react-native'
import type { FC } from 'react'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'

const BookImpression: FC = () => {
	const { params } = useTypedRoute<'BookImpression'>()
	const { navigate } = useTypedNavigation()

	const { control, handleSubmit, watch } = useForm<ReviewBookType>({
		mode: 'onSubmit',
		resolver: zodResolver(ImpressionBookSchema)
	})

	const { mutateAsync: submitImpression, isPending } = useMutation({
		mutationFn: (data: ImpressionDto) =>
			api.impression.impression(params.slug, data)
	})

	const rating = watch('rating')
	const submitReview = async (data: ReviewBookType) => {
		try {
			await submitImpression({
				rating: data.rating,
				tags: data.tags,
				comment: data.comment
			})
			trackEvent('book_impression_submitted', {
				book_slug: params.slug,
				rating: data.rating,
				tags: data.tags,
				tags_count: data.tags.length,
				has_comment: Boolean(data.comment?.trim())
			})
			successToast('Thanks for your feedback!')
			navigate('Library')
		} catch (error) {
			errorToast(error ?? new Error('Failed to submit feedback'), {
				scope: 'book-impression:submit',
				action: 'Submit book feedback',
				extra: { slug: params.slug }
			})
		}
	}
	return (
		<ScrollView className='h-full px-2'>
			<View className='items-start'>
				<Icon
					className='mt-2'
					icon={Close}
					size='md'
					variant='muted'
					onPress={() => navigate('Library')}
				/>
			</View>
			<FinishBook className='mx-auto' height={200} width={250} />
			<Title className='mt-8 text-center' size={'xxl'} weight='bold'>
				Thanks for reading!
			</Title>
			<Title color={Color.gray} className='text-center' weight='regular'>
				Your feedback is important to us
			</Title>
			<RatingSelect control={control} name='rating' />
			{rating > 0 && (
				<View className='w-full items-center justify-center'>
					<Title size={'xl'} className='my-1.5 mb-0 text-center' weight='bold'>
						{`Thanks, Why ${rating > 3 ? 'did' : "didn't"} you like the book?`}
					</Title>
					<TagsSelect
						control={control}
						name='tags'
						currentRating={watch('rating')}
					/>

					<Field
						isArea
						className='mb-4'
						control={control}
						placeholder='Share your thoughts with us here. '
						name='comment'
					/>
					<Button
						size='lg'
						variant='primary'
						className='mb-4 w-full'
						isLoading={isPending}
						onPress={handleSubmit(submitReview)}>
						Submit
					</Button>
				</View>
			)}
		</ScrollView>
	)
}

export default BookImpression
