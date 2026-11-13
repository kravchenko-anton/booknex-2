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
import { Controller, Get, Param } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { FindOneGenreOutput, ShortGenre } from './genre.dto.js';
import { GenreService } from './genre.service.js';
let GenreController = class GenreController {
    genreService;
    constructor(genreService) {
        this.genreService = genreService;
    }
    async catalog() {
        return this.genreService.catalog();
    }
    async byId(genreId) {
        return this.genreService.byId(genreId);
    }
};
__decorate([
    Get(),
    ApiOkResponse({ type: [ShortGenre] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GenreController.prototype, "catalog", null);
__decorate([
    Auth(),
    Get('/by-id/:slug'),
    ApiOkResponse({ type: FindOneGenreOutput }),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GenreController.prototype, "byId", null);
GenreController = __decorate([
    ApiTags('🔖 genre'),
    ApiBearerAuth(),
    Controller('genre'),
    __metadata("design:paramtypes", [GenreService])
], GenreController);
export { GenreController };
//# sourceMappingURL=genre.controller.js.map