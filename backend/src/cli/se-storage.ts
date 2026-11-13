import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import sharp from 'sharp'
import { optimizeFilename } from '../utils/helpers/string.functions.js'

export type StorageFolder = 'ebooks' | 'booksCovers' | 'imagesInBook'

export async function uploadToStorage({
	storagePath,
	folder,
	file,
	fileName
}: {
	storagePath: string
	folder: StorageFolder
	file: Buffer
	fileName: string
}): Promise<{ name: string }> {
	const optimizedFile =
		folder === 'ebooks' || folder === 'imagesInBook'
			? file
			: await sharp(file)
					.resize({ height: 1200, width: 800 })
					.toFormat('jpeg', { progressive: true, quality: 50 })
					.toBuffer()

	const optimizedFileName = `${folder}/${
		Date.now() - Math.floor(Math.random() * 1000)
	}-${optimizeFilename(fileName)}`

	const fullPath = join(storagePath, optimizedFileName)
	await mkdir(dirname(fullPath), { recursive: true })
	await writeFile(fullPath, optimizedFile)

	return { name: optimizedFileName }
}
