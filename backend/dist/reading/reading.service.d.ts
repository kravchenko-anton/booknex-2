import type { GptExplain, TranslateText } from './reading.dto.js';
import type { EnvConfig } from '../utils/config/env-config.js';
import { ConfigService } from '@nestjs/config';
import * as deepl from 'deepl-node';
import { PrismaService } from '../utils/services/prisma.service.js';
export declare class ReadingService {
    private readonly prisma;
    private readonly configService;
    private readonly openAi;
    private readonly deepl;
    constructor(prisma: PrismaService, configService: ConfigService<EnvConfig>);
    translateText(dto: TranslateText): Promise<deepl.TextResult>;
    gptExplain(dto: GptExplain): Promise<string | null>;
}
