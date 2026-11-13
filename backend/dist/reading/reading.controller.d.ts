import { GptExplain, TranslateText } from './reading.dto.js';
import { ReadingService } from './reading.service.js';
export declare class ReadingController {
    private readonly readingService;
    constructor(readingService: ReadingService);
    gptExplain(dto: GptExplain): Promise<void>;
    translate(dto: TranslateText): Promise<{
        text: string;
        detectedSourceLang: string;
    }>;
}
