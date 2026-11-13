var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var StorageService_1;
import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { adminErrors, globalErrors } from '../shared/errors.js';
import { StorageFolderArray, storageFolder } from '../shared/helpers/storage-types.js';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import { serverError } from '../utils/helpers/server-error.js';
import { optimizeFilename } from '../utils/helpers/string.functions.js';
let StorageService = StorageService_1 = class StorageService {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    async upload({ file, fileName, folder }) {
        if (!StorageFolderArray.includes(folder)) {
            throw serverError(HttpStatus.BAD_REQUEST, adminErrors.invalidFolder);
        }
        const optimizedFile = folder === storageFolder.ebooks || folder === storageFolder.imagesInBook
            ? file
            : await sharp(file)
                .resize({
                height: 1200,
                width: 800
            })
                .toFormat('jpeg', { progressive: true, quality: 50 })
                .toBuffer();
        const optimizedFileName = `${folder}/${Date.now() - Math.floor(Math.random() * 1000)}-${optimizeFilename(fileName)}`;
        const storagePath = this.configService.getOrThrow('STORAGE_PATH');
        const fullPath = join(storagePath, optimizedFileName);
        await mkdir(dirname(fullPath), { recursive: true });
        await writeFile(fullPath, optimizedFile).catch(() => {
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.invalidValue);
        });
        Logger.log(`File ${optimizedFileName} uploaded to ${folder} folder`, StorageService_1.name);
        return {
            name: optimizedFileName
        };
    }
};
StorageService = StorageService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], StorageService);
export { StorageService };
//# sourceMappingURL=storage.service.js.map