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
import { GptExplain, TranslateText } from './reading.dto.js';
import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { ReadingService } from './reading.service.js';
let ReadingController = class ReadingController {
    readingService;
    constructor(readingService) {
        this.readingService = readingService;
    }
    gptExplain(dto) {
        return this.readingService.gptExplain(dto);
    }
    translate(dto) {
        return this.readingService.translateText(dto);
    }
};
__decorate([
    Post('/gpt-explain'),
    ApiBody({ type: GptExplain }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GptExplain]),
    __metadata("design:returntype", void 0)
], ReadingController.prototype, "gptExplain", null);
__decorate([
    Post('/translate'),
    ApiBody({ type: TranslateText }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TranslateText]),
    __metadata("design:returntype", void 0)
], ReadingController.prototype, "translate", null);
ReadingController = __decorate([
    Controller('reading'),
    __metadata("design:paramtypes", [ReadingService])
], ReadingController);
export { ReadingController };
//# sourceMappingURL=reading.controller.js.map