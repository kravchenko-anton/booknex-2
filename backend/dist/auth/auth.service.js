var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../generated/prisma/client.js';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { authErrors, globalErrors } from '../shared/errors.js';
import { OAuth2Client } from 'google-auth-library';
import { ReturnGenreObject } from '../genre/return.genre.object.js';
import { UserService } from '../user/user.service.js';
import { serverError } from '../utils/helpers/server-error.js';
import { PrismaService } from '../utils/services/prisma.service.js';
const appleJwks = createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys'));
let AuthService = class AuthService {
    prisma;
    jwt;
    usersService;
    configService;
    google;
    constructor(prisma, jwt, usersService, configService) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.usersService = usersService;
        this.configService = configService;
        this.google = new OAuth2Client(configService.get('GOOGLE_CLIENT_ID'), configService.get('GOOGLE_CLIENT_SECRET'));
    }
    async googleSign(dto) {
        const ticket = await this.google
            .verifyIdToken({
            idToken: dto.socialId,
            audience: [this.configService.getOrThrow('GOOGLE_CLIENT_ID')]
        })
            .catch(() => {
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken);
        });
        const data = ticket.getPayload();
        if (!data?.sub)
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken);
        const user = await this.prisma.user.findUnique({
            where: {
                socialId: data.sub
            }
        });
        if (user) {
            const tokens = this.issueToken(user.id);
            return {
                type: 'login',
                user: this.userFields(user),
                ...tokens
            };
        }
        if (!data.email)
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidGoogleToken);
        await this.checkEmailExist(data.email);
        const popularGenres = await this.getPopular();
        const newUser = await this.prisma.user.create({
            data: {
                email: data.email,
                socialId: data.sub,
                authType: 'google',
                goalMinutes: 10,
                selectedGenres: {
                    connect: popularGenres.map(genre => ({
                        id: genre.id
                    }))
                },
                role: Role.user,
                fullName: data.given_name && data.family_name
                    ? `${data.given_name} ${data.family_name}`
                    : data.email.split('@')[0],
                picture: data.picture || 'fallback.png',
                location: data.locale || 'unknown'
            }
        });
        const newTokens = this.issueToken(newUser.id);
        return {
            type: 'register',
            user: this.userFields(newUser),
            ...newTokens
        };
    }
    async appleSign(dto) {
        const audience = this.configService.getOrThrow('APPLE_CLIENT_ID');
        const payload = await jwtVerify(dto.socialId, appleJwks, {
            issuer: 'https://appleid.apple.com',
            audience
        })
            .then(result => result.payload)
            .catch(() => {
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken);
        });
        const sub = typeof payload.sub === 'string' ? payload.sub : null;
        if (!sub)
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken);
        const user = await this.prisma.user.findUnique({
            where: {
                socialId: sub
            }
        });
        if (user) {
            const tokens = this.issueToken(user.id);
            return {
                type: 'login',
                user: this.userFields(user),
                ...tokens
            };
        }
        const email = typeof payload.email === 'string' ? payload.email : undefined;
        if (!email)
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.invalidAppleToken);
        await this.checkEmailExist(email);
        const popularGenres = await this.getPopular();
        const newUser = await this.prisma.user.create({
            data: {
                email,
                socialId: sub,
                authType: 'apple',
                goalMinutes: 10,
                selectedGenres: {
                    connect: popularGenres.map(genre => ({
                        id: genre.id
                    }))
                },
                role: Role.user,
                fullName: email.split('@')[0],
                picture: 'fallback.png',
                location: 'unknown'
            }
        });
        const newTokens = this.issueToken(newUser.id);
        return {
            type: 'register',
            user: this.userFields(newUser),
            ...newTokens
        };
    }
    async refresh(refreshToken) {
        const result = await this.jwt
            .verifyAsync(refreshToken)
            .catch(error => {
            throw serverError(HttpStatus.BAD_REQUEST, error.message);
        });
        if (!result)
            throw serverError(HttpStatus.BAD_REQUEST, globalErrors.invalidValue);
        const user = await this.usersService.getUserById(result.id, {
            email: true,
            id: true
        });
        const tokens = this.issueToken(user.id);
        return {
            user,
            ...tokens
        };
    }
    issueToken(userId) {
        const data = { id: userId };
        return {
            accessToken: this.jwt.sign(data, {
                expiresIn: '15m'
            }),
            refreshToken: this.jwt.sign(data, {
                expiresIn: '10d'
            })
        };
    }
    async getPopular() {
        return this.prisma.genre.findMany({
            take: 3,
            select: ReturnGenreObject
        });
    }
    async checkEmailExist(email) {
        const user = await this.prisma.user.findUnique({
            where: {
                email
            }
        });
        if (user)
            throw serverError(HttpStatus.BAD_REQUEST, authErrors.userExist);
    }
    userFields(user) {
        return {
            id: user.id,
            email: user.email,
            role: user.role
        };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService,
        UserService,
        ConfigService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map