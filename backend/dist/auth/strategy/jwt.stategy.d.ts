import { ConfigService } from '@nestjs/config';
import type { User } from '../../generated/prisma/client.js';
import { Strategy } from 'passport-jwt';
import { PrismaService } from '../../utils/services/prisma.service.js';
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate({ id }: Pick<User, 'id'>): Promise<{
        email: string;
        role: import("../../generated/prisma/enums.js").Role;
        socialId: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        goalMinutes: number;
        password: string | null;
        authType: import("../../generated/prisma/enums.js").AuthType;
        picture: string;
        fullName: string;
        location: string;
    } | null>;
}
export {};
