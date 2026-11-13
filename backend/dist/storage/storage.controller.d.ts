import type { UploadedFile as UploadedFileType } from '../types/uploaded-file.js';
import * as storageTypes from '../shared/helpers/storage-types.js';
import { UploadOutputDto } from './storage.dto.js';
import { StorageService } from './storage.service.js';
export declare class StorageController {
    private readonly uploadService;
    constructor(uploadService: StorageService);
    upload(file: UploadedFileType, folder: storageTypes.StorageFolderType): Promise<UploadOutputDto>;
}
