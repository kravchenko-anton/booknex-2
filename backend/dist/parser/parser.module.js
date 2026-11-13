var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { PrismaService } from '../utils/services/prisma.service.js';
import { ParserController } from './parser.controller.js';
import { ParserService } from './parser.service.js';
let ParserModule = class ParserModule {
};
ParserModule = __decorate([
    Module({
        controllers: [ParserController],
        providers: [ParserService, PrismaService]
    })
], ParserModule);
export { ParserModule };
//# sourceMappingURL=parser.module.js.map