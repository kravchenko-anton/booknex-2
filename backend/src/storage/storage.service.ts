import type { EnvConfig } from '../utils/config/env-config.js'
import { HttpStatus, Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { adminErrors, globalErrors } from '../shared/errors.js'
import {
	StorageFolderArray,
	storageFolder,
	type StorageFolderType
} from '../shared/helpers/storage-types.js'
import { mkdir, unlink, writeFile } from 'node:fs/promises'
import { dirname, join, resolve, sep } from 'node:path'
import sharp from 'sharp'
import { serverError } from '../utils/helpers/server-error.js'
import { optimizeFilename } from '../utils/helpers/string.functions.js'

@Injectable()
export class StorageService {
	constructor(private readonly configService: ConfigService<EnvConfig>) {}

	async upload({
		file,
		fileName,
		folder
	}: {
		file: Buffer
		fileName: string
		folder: StorageFolderType
	}) {
		if (!StorageFolderArray.includes(folder)) {
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFolder)
		}
		const optimizedFile =
			folder === storageFolder.ebooks || folder === storageFolder.imagesInBook
				? file
				: await sharp(file)
						.resize({
							height: 1200,
							width: 800
						})

						.toFormat('jpeg', { progressive: true, quality: 50 })
						.toBuffer()

		const optimizedFileName = `${folder}/${
			Date.now() - Math.floor(Math.random() * 1000)
		}-${optimizeFilename(fileName)}`

		const storagePath = this.configService.getOrThrow('STORAGE_PATH')
		const fullPath = join(storagePath, optimizedFileName)
		await mkdir(dirname(fullPath), { recursive: true })
		await writeFile(fullPath, optimizedFile).catch(() => {
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.invalidValue)
		})
		Logger.log(
			`File ${optimizedFileName} uploaded to ${folder} folder`,
			StorageService.name
		)
		return {
			name: optimizedFileName
		}
	}

	/**
	 * Deletes a previously uploaded file (e.g. `ebooks/123-book.epub`).
	 * Ignores empty names, missing files and paths outside STORAGE_PATH.
	 * Returns true when a file was removed.
	 */
	async remove(fileName?: string | null): Promise<boolean> {
		if (!fileName?.trim()) return false
		const storagePath = resolve(this.configService.getOrThrow('STORAGE_PATH'))
		const fullPath = resolve(storagePath, fileName.trim())
		if (!fullPath.startsWith(storagePath + sep)) return false
		try {
			await unlink(fullPath)
			return true
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
				Logger.warn(
					`Failed to delete ${fileName}: ${error instanceof Error ? error.message : String(error)}`,
					StorageService.name
				)
			}
			return false
		}
	}
}
