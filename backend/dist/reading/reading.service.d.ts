import type { GptExplain, TranslateText } from './reading.dto.js';
import type { EnvConfig } from '../utils/config/env-config.js';
import { ConfigService } from '@nestjs/config';
export declare class ReadingService {
    private readonly configService;
    constructor(configService: ConfigService<EnvConfig>);
    translateText(dto: TranslateText): Promise<{
        text: string;
        detectedSourceLang: string;
    }>;
    gptExplain(_dto: GptExplain): Promise<void>;
}
