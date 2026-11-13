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
import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { CurrentUser } from '../auth/decorators/user.decorator.js';
import { ShortGenre } from '../genre/genre.dto.js';
import { UpdateRecommendationDto } from './recommendation.dto.js';
import { RecommendationService } from './recommendation.service.js';
let RecommendationController = class RecommendationController {
    recommendationService;
    constructor(recommendationService) {
        this.recommendationService = recommendationService;
    }
    async updateRecommendation(userId, dto) {
        return this.recommendationService.updateSelectedGenres(userId, dto);
    }
    async currentRecommendation(userId) {
        return this.recommendationService.userSelectedGenresById(userId);
    }
};
__decorate([
    Auth(),
    Post('/update-recommendation'),
    ApiOkResponse({ description: 'Recommendation updated' }),
    ApiBody({ type: UpdateRecommendationDto }),
    __param(0, CurrentUser('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateRecommendationDto]),
    __metadata("design:returntype", Promise)
], RecommendationController.prototype, "updateRecommendation", null);
__decorate([
    Auth(),
    Get('/recommendation-genre'),
    ApiOkResponse({
        type: [ShortGenre],
        description: 'Recommendation genres'
    }),
    __param(0, CurrentUser('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RecommendationController.prototype, "currentRecommendation", null);
RecommendationController = __decorate([
    Controller('recommendation'),
    ApiTags('📨 recommendation'),
    ApiBearerAuth(),
    __metadata("design:paramtypes", [RecommendationService])
], RecommendationController);
export { RecommendationController };
//# sourceMappingURL=recommendation.controller.js.map