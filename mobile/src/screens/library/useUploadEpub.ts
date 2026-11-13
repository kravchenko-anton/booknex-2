import { env } from '@/env-config'
import { useTypedNavigation } from '@/hooks'
import { getAccessToken } from '@/screens/auth/store/auth-helper'
import { cacheLocalEpub } from '@/screens/reader/functions/load-ebook'
import { haptics } from '@/utils/haptics'
import {
	addAnalyticsBreadcrumb,
	syncPersonProperties,
	trackEvent
} from '@/utils/posthog'
import { errorToast, successToast } from '@/utils/toast'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import * as DocumentPicker from 'expo-document-picker'
import { MutationKeys, QueryKeys } from '@/shared/utils/query-keys'
import { useState } from 'react'
import { instance } from '@/api/interceptors'

type UploadEpubResponse = {
	slug: string
	title: string
}

const uploadEpubFile = async (asset: DocumentPicker.DocumentPickerAsset) => {
	const formData = new FormData()
	formData.append('file', {
		uri: asset.uri,
		name: asset.name || 'book.epub',
		type: asset.mimeType || 'application/epub+zip'
	} as unknown as Blob)

	const accessToken = await getAccessToken()
	const response = await instance.post<UploadEpubResponse>(
		`${env.SERVER_URL}/book/upload-epub`,
		formData,
		{
			headers: {
				Authorization: accessToken ? `Bearer ${accessToken}` : undefined,
				// Let React Native set multipart boundary.
				'Content-Type': undefined as unknown as string
			}
		}
	)
	return response.data
}

export const useUploadEpub = () => {
	const { navigate } = useTypedNavigation()
	const queryClient = useQueryClient()
	const [picking, setPicking] = useState(false)

	const { mutateAsync, isPending } = useMutation({
		mutationKey: MutationKeys.book.uploadEpub,
		mutationFn: async (asset: DocumentPicker.DocumentPickerAsset) => {
			const data = await uploadEpubFile(asset)
			await cacheLocalEpub(data.slug, asset.uri)
			return {
				...data,
				fileSizeBytes: asset.size ?? undefined,
				mimeType: asset.mimeType ?? undefined
			}
		},
		onSuccess: async data => {
			trackEvent('book_upload_completed', {
				book_slug: data.slug,
				book_title: data.title,
				file_size_bytes: data.fileSizeBytes,
				mime_type: data.mimeType
			})
			syncPersonProperties({
				has_uploaded_books: true,
				last_uploaded_book_slug: data.slug,
				last_uploaded_book_title: data.title,
				last_book_uploaded_at: new Date().toISOString()
			})
			addAnalyticsBreadcrumb(`Uploaded book: ${data.title}`, {
				book_slug: data.slug
			})
			await queryClient.invalidateQueries({ queryKey: QueryKeys.library })
			successToast('Book added to your library')
			navigate('Reader', { slug: data.slug, initialScrollPosition: 0 })
		}
	})

	const pickAndUpload = async (source?: unknown) => {
		if (picking || isPending) return
		const resolvedSource = typeof source === 'string' ? source : 'library'
		setPicking(true)
		trackEvent('book_upload_initiated', { source: resolvedSource })
		let selectedAsset: DocumentPicker.DocumentPickerAsset | undefined
		try {
			const result = await DocumentPicker.getDocumentAsync({
				type: ['application/epub+zip', 'application/epub', '.epub'],
				copyToCacheDirectory: true,
				multiple: false
			})
			if (result.canceled || !result.assets?.[0]) {
				trackEvent('book_upload_cancelled', { source: resolvedSource })
				return
			}
			const asset = result.assets[0]
			selectedAsset = asset
			const name = asset.name?.toLowerCase() || ''
			if (!name.endsWith('.epub') && asset.mimeType !== 'application/epub+zip') {
				trackEvent('book_upload_validation_failed', {
					source: resolvedSource,
					reason: 'invalid_extension',
					file_size_bytes: asset.size ?? undefined,
					mime_type: asset.mimeType ?? undefined
				})
				errorToast('Please select an EPUB file', {
					scope: 'library:upload-epub',
					action: 'Validate selected EPUB file',
					level: 'warning',
					extra: { fileName: asset.name, mimeType: asset.mimeType }
				})
				return
			}
			haptics.light()
			await mutateAsync(asset)
		} catch (error) {
			trackEvent('book_upload_failed', {
				source: resolvedSource,
				file_size_bytes: selectedAsset?.size ?? undefined,
				error_message:
					error instanceof Error
						? error.message
						: String(error ?? 'EPUB upload failed')
			})
			errorToast(error, {
				scope: 'library:upload-epub',
				action: 'Upload EPUB book'
			})
		} finally {
			setPicking(false)
		}
	}

	return {
		pickAndUpload,
		isUploading: picking || isPending
	}
}
