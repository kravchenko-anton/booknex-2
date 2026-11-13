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
import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
const toLibreLang = (code) => code.trim().toLowerCase().split('-')[0];
let ReadingService = class ReadingService {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    async translateText(dto) {
        const base = this.configService
            .getOrThrow('LIBRETRANSLATE_URL')
            .replace(/\/$/, '');
        const apiKey = this.configService.get('LIBRETRANSLATE_API_KEY');
        try {
            const { data } = await axios.post(`${base}/translate`, {
                q: dto.text,
                source: 'auto',
                target: toLibreLang(dto.targetLang),
                format: 'text',
                ...(apiKey ? { api_key: apiKey } : {})
            });
            return {
                text: data.translatedText,
                detectedSourceLang: (data.detectedLanguage?.language ?? 'auto').toUpperCase()
            };
        }
        catch {
            throw serverError(HttpStatus.BAD_GATEWAY, 'Failed to translate text');
        }
    }
    async gptExplain(_dto) {
        throw serverError(HttpStatus.NOT_IMPLEMENTED, 'Book explanations are unavailable');
    }
};
ReadingService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], ReadingService);
export { ReadingService };
//# sourceMappingURL=reading.service.js.map