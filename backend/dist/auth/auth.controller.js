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
import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { AppleAuthDto, AuthOutput, GoogleAuthDto, RefreshDto } from './auth.dto.js';
import { AuthService } from './auth.service.js';
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async googleSign(dto) {
        return this.authService.googleSign(dto);
    }
    async appleSign(dto) {
        return this.authService.appleSign(dto);
    }
    async refreshToken(dto) {
        return this.authService.refresh(dto.refreshToken);
    }
};
__decorate([
    Post('/google-sign'),
    ApiOkResponse({
        description: 'Return access and refresh token',
        type: AuthOutput
    }),
    ApiBody({
        type: GoogleAuthDto,
        description: 'Sign in with google account'
    }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GoogleAuthDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "googleSign", null);
__decorate([
    Post('/apple-sign'),
    ApiOkResponse({
        description: 'Return access and refresh token',
        type: AuthOutput
    }),
    ApiBody({
        type: AppleAuthDto,
        description: 'Sign in with Apple account'
    }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AppleAuthDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "appleSign", null);
__decorate([
    Post('/refresh'),
    ApiBody({
        type: RefreshDto,
        description: 'Refresh access token'
    }),
    ApiOkResponse({
        description: 'Return access token',
        type: AuthOutput
    }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RefreshDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshToken", null);
AuthController = __decorate([
    ApiTags('🔐 auth'),
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map