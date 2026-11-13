var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { CatalogOutput, CreateBookDto, FullBook, InfoBySlug, UpdateBookDto, UploadEpubOutput } from './book.dto.js';
import { Body, Controller, Delete, Get, MaxFileSizeValidator, Param, ParseFilePipe, Post, Put, Query, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { CurrentUser } from '../auth/decorators/user.decorator.js';
import { OptionalJwtGuard } from '../utils/guards/optional-jwt.guard.js';
import { BookService } from './book.service.js';
let BookController = class BookController {
    bookService;
    constructor(bookService) {
        this.bookService = bookService;
    }
    async infoBySlug(bookSlug, userId) {
        return this.bookService.infoBySlug(bookSlug, userId);
    }
    async uploadEpub(userId, file) {
        return this.bookService.uploadEpub(userId, file);
    }
    async adminInfoById(id) {
        return this.bookService.infoBySlugAdmin(id);
    }
    async catalog(searchTerm, page) {
        return this.bookService.catalog(searchTerm, page || 1);
    }
    async create(dto) {
        return this.bookService.create(dto);
    }
    async update(bookSlug, dto) {
        return this.bookService.update(bookSlug, dto);
    }
    async remove(slug) {
        return this.bookService.remove(slug);
    }
};
__decorate([
    UseGuards(OptionalJwtGuard),
    Get('/info/by-slug/:slug'),
    ApiOkResponse({ type: InfoBySlug }),
    __param(0, Param('slug')),
    __param(1, CurrentUser('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "infoBySlug", null);
__decorate([
    Auth(),
    Post('/upload-epub'),
    ApiOkResponse({ type: UploadEpubOutput }),
    ApiConsumes('multipart/form-data'),
    ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary'
                }
            }
        }
    }),
    UseInterceptors(FileInterceptor('file')),
    __param(0, CurrentUser('id')),
    __param(1, UploadedFile(new ParseFilePipe({
        validators: [
            new MaxFileSizeValidator({
                maxSize: 50_000_000
            })
        ]
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "uploadEpub", null);
__decorate([
    Auth('admin'),
    Get('/admin-info/by-id/:id'),
    ApiOkResponse({ type: FullBook }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "adminInfoById", null);
__decorate([
    Auth('admin'),
    Get('/admin/catalog'),
    ApiOkResponse({ type: CatalogOutput }),
    __param(0, Query('searchTerm')),
    __param(1, Query('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "catalog", null);
__decorate([
    Auth('admin'),
    Post('admin/create'),
    ApiOkResponse({ type: undefined }),
    ApiBody({
        type: CreateBookDto,
        description: 'Create book'
    }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBookDto]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "create", null);
__decorate([
    Auth('admin'),
    ApiOkResponse({ type: undefined }),
    Put('admin/update/:slug'),
    __param(0, Param('slug')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateBookDto]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "update", null);
__decorate([
    Auth('admin'),
    ApiOkResponse({ type: undefined }),
    Delete('admin/remove/:slug'),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BookController.prototype, "remove", null);
BookController = __decorate([
    ApiTags('📙 book'),
    ApiBearerAuth(),
    Controller('book'),
    __metadata("design:paramtypes", [BookService])
], BookController);
export { BookController };
//# sourceMappingURL=book.controller.js.map