import {
	CatalogOutput,
	CreateBookDto,
	FullBook,
	InfoBySlug,
	UpdateBookDto,
	UploadEpubOutput
} from './book.dto.js'
import {
	Body,
	Controller,
	Delete,
	Get,
	MaxFileSizeValidator,
	Param,
	ParseFilePipe,
	Post,
	Put,
	Query,
	UploadedFile,
	UseGuards,
	UseInterceptors
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import type { UploadedFile as UploadedFileType } from '../types/uploaded-file.js'
import {
	ApiBearerAuth,
	ApiBody,
	ApiConsumes,
	ApiOkResponse,
	ApiTags
} from '@nestjs/swagger'
import { Auth } from '../auth/decorators/auth.decorator.js'
import { CurrentUser } from '../auth/decorators/user.decorator.js'
import { OptionalJwtGuard } from '../utils/guards/optional-jwt.guard.js'
import { BookService } from './book.service.js'

@ApiTags('📙 book')
@ApiBearerAuth()
@Controller('book')
export class BookController {
	constructor(private readonly bookService: BookService) {}

	@UseGuards(OptionalJwtGuard)
	@Get('/info/by-slug/:slug')
	@ApiOkResponse({ type: InfoBySlug })
	async infoBySlug(
		@Param('slug') bookSlug: string,
		@CurrentUser('id') userId?: string
	): Promise<InfoBySlug> {
		return this.bookService.infoBySlug(bookSlug, userId)
	}

	@Auth()
	@Post('/upload-epub')
	@ApiOkResponse({ type: UploadEpubOutput })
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
	@UseInterceptors(FileInterceptor('file'))
	async uploadEpub(
		@CurrentUser('id') userId: string,
		@UploadedFile(
			new ParseFilePipe({
				validators: [
					new MaxFileSizeValidator({
						maxSize: 50_000_000
					})
				]
			})
		)
		file: UploadedFileType
	): Promise<UploadEpubOutput> {
		return this.bookService.uploadEpub(userId, file)
	}

	@Auth('admin')
	@Get('/admin-info/by-id/:id')
	@ApiOkResponse({ type: FullBook })
	async adminInfoById(@Param('id') id: string): Promise<FullBook> {
		return this.bookService.infoBySlugAdmin(id)
	}

	@Auth('admin')
	@Get('/admin/catalog')
	@ApiOkResponse({ type: CatalogOutput })
	async catalog(
		@Query('searchTerm') searchTerm: string,
		@Query('page') page: number
	): Promise<CatalogOutput> {
		return this.bookService.catalog(searchTerm, page || 1)
	}

	@Auth('admin')
	@Post('admin/create')
	@ApiOkResponse({ type: undefined })
	@ApiBody({
		type: CreateBookDto,
		description: 'Create book'
	})
	async create(@Body() dto: CreateBookDto) {
		return this.bookService.create(dto)
	}

	@Auth('admin')
	@ApiOkResponse({ type: undefined })
	@Put('admin/update/:slug')
	async update(@Param('slug') bookSlug: string, @Body() dto: UpdateBookDto) {
		return this.bookService.update(bookSlug, dto)
	}

	@Auth('admin')
	@ApiOkResponse({ type: undefined })
	@Delete('admin/remove/:slug')
	async remove(@Param('slug') slug: string) {
		return this.bookService.remove(slug)
	}
}
