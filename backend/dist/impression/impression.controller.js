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
import { Auth } from '../auth/decorators/auth.decorator.js';
import { CurrentUser } from '../auth/decorators/user.decorator.js';
import { Body, Controller, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { ImpressionDto } from './impression.dto.js';
import { ImpressionService } from './impression.service.js';
let ImpressionController = class ImpressionController {
    impressionService;
    constructor(impressionService) {
        this.impressionService = impressionService;
    }
    create(userId, slug, dto) {
        return this.impressionService.create(userId, slug, dto);
    }
};
__decorate([
    Auth(),
    Post('/impression/:slug'),
    ApiBody({ type: ImpressionDto }),
    __param(0, CurrentUser('id')),
    __param(1, Param('slug')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, ImpressionDto]),
    __metadata("design:returntype", void 0)
], ImpressionController.prototype, "create", null);
ImpressionController = __decorate([
    ApiBearerAuth(),
    Controller('impression'),
    ApiTags('💬 Impression'),
    __metadata("design:paramtypes", [ImpressionService])
], ImpressionController);
export { ImpressionController };
//# sourceMappingURL=impression.controller.js.map