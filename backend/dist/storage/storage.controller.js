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
import { Controller, MaxFileSizeValidator, Param, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import * as storageTypes from '../shared/helpers/storage-types.js';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { UploadOutputDto } from './storage.dto.js';
import { StorageService } from './storage.service.js';
let StorageController = class StorageController {
    uploadService;
    constructor(uploadService) {
        this.uploadService = uploadService;
    }
    async upload(file, folder) {
        return this.uploadService.upload({
            file: file.buffer,
            fileName: file.originalname,
            folder
        });
    }
};
__decorate([
    Post('/:folder'),
    ApiParam({
        name: 'folder',
        enum: storageTypes.StorageFolderArray
    }),
    UseInterceptors(FileInterceptor('file')),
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
    ApiOkResponse({ description: 'File uploaded', type: UploadOutputDto }),
    __param(0, UploadedFile(new ParseFilePipe({
        validators: [
            new MaxFileSizeValidator({
                maxSize: Number(process.env.MAX_UPLOAD_SIZE)
            })
        ]
    }))),
    __param(1, Param('folder')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], StorageController.prototype, "upload", null);
StorageController = __decorate([
    ApiTags('storage'),
    ApiBearerAuth(),
    Controller('storage'),
    Auth('admin'),
    __metadata("design:paramtypes", [StorageService])
], StorageController);
export { StorageController };
//# sourceMappingURL=storage.controller.js.map