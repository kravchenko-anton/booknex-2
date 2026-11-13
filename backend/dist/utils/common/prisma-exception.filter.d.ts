import { type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import type { HttpServer } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
export declare class PrismaClientExceptionFilter extends BaseExceptionFilter {
    constructor(applicationRef?: HttpServer);
    catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost): void;
}
