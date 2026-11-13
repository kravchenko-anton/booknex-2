var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { serverError } from '../utils/helpers/server-error.js';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as deepl from 'deepl-node';
import { PrismaService } from '../utils/services/prisma.service.js';
import OpenAI from 'openai';
let ReadingService = class ReadingService {
    prisma;
    configService;
    openAi;
    deepl;
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
        this.openAi = new OpenAI({
            apiKey: this.configService.get('OPENAI_API_KEY')
        });
        this.deepl = new deepl.Translator(this.configService.get('DEEPL_API_KEY'));
    }
    async translateText(dto) {
        return this.deepl.translateText(dto.text, null, dto.targetLang, {
            context: dto.context
        });
    }
    async gptExplain(dto) {
        return this.openAi.chat.completions
            .create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'user',
                    content: `
							Analyze the selected text from the book "${dto.bookTitle}".
							Selected Text: "${dto.selectedText}"
							Context: "${dto.context}"
							Please provide:
							1. Its significance within the context.
							2. Its role in the narrative or character development.
							3. The author's intended meaning.
							4. Any subtextual meanings.
							5. Its impact on the reader.
							Summarize in 2-3 sentences.Without mentioning the title of the book or the character's name.
							`
                }
            ]
        })
            .catch(error => {
            console.error(error);
            throw serverError(300, 'Failed to generate explanation');
        })
            .then(response => {
            if (!response.choices[0])
                throw serverError(300, 'Failed to generate explanation');
            return response.choices[0].message.content;
        });
    }
};
ReadingService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        ConfigService])
], ReadingService);
export { ReadingService };
//# sourceMappingURL=reading.service.js.map