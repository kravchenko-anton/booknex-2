var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ReturnGenreObject } from '../genre/return.genre.object.js';
import { HttpStatus, Injectable } from '@nestjs/common';
import { adminErrors } from '../shared/errors.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
let RecommendationService = class RecommendationService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async userSelectedGenresById(userId) {
        const userSelectedGenres = await this.prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                selectedGenres: {
                    select: ReturnGenreObject
                }
            }
        });
        return userSelectedGenres?.selectedGenres || [];
    }
    async updateSelectedGenres(id, dto) {
        await this.checkUserExist(id);
        const selectedGenres = await this.prisma.genre.findMany({
            where: {
                id: {
                    in: dto.genreSlugs
                }
            },
            select: {
                id: true
            }
        });
        await this.prisma.user.update({
            where: { id },
            data: {
                selectedGenres: {
                    set: selectedGenres
                }
            }
        });
    }
    async checkUserExist(id) {
        const userExist = await this.prisma.user.findUnique({
            where: { id: id },
            select: {
                id: true
            }
        });
        if (!userExist)
            throw serverError(HttpStatus.BAD_REQUEST, adminErrors.userNotFound);
        return !!userExist;
    }
};
RecommendationService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], RecommendationService);
export { RecommendationService };
//# sourceMappingURL=recommendation.service.js.map