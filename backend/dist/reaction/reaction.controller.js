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
import { CreateReaction, ReactionByBookOutput, ReactionListOutput, UpdateReaction } from './reaction.dto.js';
import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { ReactionService } from './reaction.service.js';
let ReactionController = class ReactionController {
    reactionService;
    constructor(reactionService) {
        this.reactionService = reactionService;
    }
    create(userId, dto) {
        return this.reactionService.create(userId, dto);
    }
    reactionList(userId) {
        return this.reactionService.reactionList(userId);
    }
    reactionByBook(id, userId) {
        return this.reactionService.reactionByBook(id, userId);
    }
    update(userId, dto) {
        return this.reactionService.update(userId, dto);
    }
    remove(id, userId) {
        return this.reactionService.remove(id, userId);
    }
};
__decorate([
    Auth(),
    Post('/create'),
    ApiBody({ type: CreateReaction }),
    __param(0, CurrentUser('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateReaction]),
    __metadata("design:returntype", void 0)
], ReactionController.prototype, "create", null);
__decorate([
    Auth(),
    Get('/reaction-list'),
    ApiOkResponse({ type: [ReactionListOutput] }),
    __param(0, CurrentUser('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReactionController.prototype, "reactionList", null);
__decorate([
    Auth(),
    Get('/reaction-by-bookId/:id'),
    ApiOkResponse({ type: ReactionByBookOutput, isArray: true }),
    __param(0, Param('bookSlug')),
    __param(1, CurrentUser('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ReactionController.prototype, "reactionByBook", null);
__decorate([
    Auth(),
    Post('/update'),
    ApiBody({ type: UpdateReaction }),
    __param(0, CurrentUser('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateReaction]),
    __metadata("design:returntype", void 0)
], ReactionController.prototype, "update", null);
__decorate([
    Auth(),
    Put('/delete/:id'),
    __param(0, Param('id')),
    __param(1, CurrentUser('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReactionController.prototype, "remove", null);
ReactionController = __decorate([
    ApiBearerAuth(),
    Controller('reaction'),
    ApiTags('👍 Reaction'),
    __metadata("design:paramtypes", [ReactionService])
], ReactionController);
export { ReactionController };
//# sourceMappingURL=reaction.controller.js.map