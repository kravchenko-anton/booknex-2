import type { EnvConfig } from '../utils/config/env-config.js';
import { ConfigService } from '@nestjs/config';
import { type StorageFolderType } from '../shared/helpers/storage-types.js';
export declare class StorageService {
    private readonly configService;
    private readonly s3;
    constructor(configService: ConfigService<EnvConfig>);
    upload({ file, fileName, folder }: {
        file: Buffer;
        fileName: string;
        folder: StorageFolderType;
    }): Promise<{
        name: string;
    }>;
}
