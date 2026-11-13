import type { PrismaService } from '../services/prisma.service.js';
export declare function resolveBookId(prisma: PrismaService, slugOrId: string): Promise<string>;
export declare function resolveBookIds(prisma: PrismaService, slugOrIds: string[]): Promise<Map<string, string>>;
