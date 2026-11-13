import { env } from '@/env-config'
import { useTypedNavigation } from '@/hooks'
import { getAccessToken } from '@/screens/auth/store/auth-helper'
import { cacheLocalEpub } from '@/screens/reader/functions/load-ebook'
import { haptics } from '@/utils/haptics'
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
			return data
		},
		onSuccess: async data => {
			await queryClient.invalidateQueries({ queryKey: QueryKeys.library })
			successToast('Book added to your library')
			navigate('Reader', { slug: data.slug, initialScrollPosition: 0 })
		}
	})

	const pickAndUpload = async () => {
		if (picking || isPending) return
		setPicking(true)
		try {
			const result = await DocumentPicker.getDocumentAsync({
				type: ['application/epub+zip', 'application/epub', '.epub'],
				copyToCacheDirectory: true,
				multiple: false
			})
			if (result.canceled || !result.assets?.[0]) return
			const asset = result.assets[0]
			const name = asset.name?.toLowerCase() || ''
			if (!name.endsWith('.epub') && asset.mimeType !== 'application/epub+zip') {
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
