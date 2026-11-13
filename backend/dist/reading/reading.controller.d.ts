import { GptExplain, TranslateText } from './reading.dto.js';
import { ReadingService } from './reading.service.js';
export declare class ReadingController {
    private readonly readingService;
    constructor(readingService: ReadingService);
    gptExplain(dto: GptExplain): Promise<string | null>;
    translate(dto: TranslateText): Promise<import("deepl-node").TextResult>;
}
