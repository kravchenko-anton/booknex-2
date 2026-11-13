import {
	Controller,
	MaxFileSizeValidator,
	Param,
	ParseFilePipe,
	Post,
	UploadedFile,
	UseInterceptors
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import type { UploadedFile as UploadedFileType } from '../types/uploaded-file.js'
import {
	ApiBearerAuth,
	ApiBody,
	ApiConsumes,
	ApiOkResponse,
	ApiParam,
	ApiTags
} from '@nestjs/swagger'
import * as storageTypes from '../shared/helpers/storage-types.js'
import { Auth } from '../auth/decorators/auth.decorator.js'
import { UploadOutputDto } from './storage.dto.js'
import { StorageService } from './storage.service.js'

@ApiTags('storage')
@ApiBearerAuth()
@Controller('storage')
@Auth('admin')
export class StorageController {
	constructor(private readonly uploadService: StorageService) {}

	@Post('/:folder')
	@ApiParam({
		name: 'folder',
		enum: storageTypes.StorageFolderArray
	})
	@UseInterceptors(FileInterceptor('file'))
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					format: 'binary'
				}
			}
		}
	})
	@ApiOkResponse({ description: 'File uploaded', type: UploadOutputDto })
	async upload(
		@UploadedFile(
			new ParseFilePipe({
				validators: [
					new MaxFileSizeValidator({
						maxSize: Number(process.env.MAX_UPLOAD_SIZE)
					})
				]
			})
		)
		file: UploadedFileType,
		@Param('folder') folder: storageTypes.StorageFolderType
	): Promise<UploadOutputDto> {
		return this.uploadService.upload({
			file: file.buffer,
			fileName: file.originalname,
			folder
		})
	}
}
