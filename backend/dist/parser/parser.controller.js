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
import { BookTemplateCatalogOutput, UnfoldOutput } from './parser.dto.js';
import { Body, Controller, Delete, Get, MaxFileSizeValidator, Param, ParseFilePipe, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { BookTemplate, ParserDto } from './parser.dto.js';
import { ParserService } from './parser.service.js';
let ParserController = class ParserController {
    parserService;
    constructor(parserService) {
        this.parserService = parserService;
    }
    async catalog(searchTerm, page) {
        return this.parserService.catalog(searchTerm, page || 1);
    }
    bySlug(slug) {
        return this.parserService.bySlug(slug);
    }
    async parse(dto) {
        return this.parserService.parse(dto);
    }
    async unfold(file) {
        return this.parserService.unfold(file);
    }
    async remove(slug) {
        return this.parserService.remove(slug);
    }
};
__decorate([
    Get('admin/catalog'),
    ApiOkResponse({ type: BookTemplateCatalogOutput }),
    ApiQuery({ name: 'searchTerm', required: false, example: 'The Hobbit' }),
    ApiQuery({ name: 'page', required: false, example: 1 }),
    __param(0, Query('searchTerm')),
    __param(1, Query('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], ParserController.prototype, "catalog", null);
__decorate([
    Get('admin/by-slug/:slug'),
    ApiOkResponse({ type: BookTemplate }),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ParserController.prototype, "bySlug", null);
__decorate([
    Post('admin/parse'),
    ApiBody({ type: ParserDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ParserDto]),
    __metadata("design:returntype", Promise)
], ParserController.prototype, "parse", null);
__decorate([
    Post('admin/unfold'),
    ApiOkResponse({
        type: UnfoldOutput,
        description: 'Unfolded book content'
    }),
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
    __param(0, UploadedFile(new ParseFilePipe({
        validators: [
            new MaxFileSizeValidator({
                maxSize: 10_000_000_000
            })
        ]
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ParserController.prototype, "unfold", null);
__decorate([
    Delete('admin/remove/:slug'),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ParserController.prototype, "remove", null);
ParserController = __decorate([
    Auth('admin'),
    ApiTags('📦 parser'),
    ApiBearerAuth(),
    Controller('parser'),
    __metadata("design:paramtypes", [ParserService])
], ParserController);
export { ParserController };
//# sourceMappingURL=parser.controller.js.map