var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Catch, HttpStatus } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '../../generated/prisma/client.js';
let PrismaClientExceptionFilter = class PrismaClientExceptionFilter extends BaseExceptionFilter {
    constructor(applicationRef) {
        super(applicationRef);
    }
    catch(exception, host) {
        const status = exception.code === 'P2025'
            ? HttpStatus.NOT_FOUND
            : exception.code === 'P2002'
                ? HttpStatus.CONFLICT
                : HttpStatus.BAD_REQUEST;
        const response = host.switchToHttp().getResponse();
        response.status(status).json({
            statusCode: status,
            message: exception.message
        });
    }
};
PrismaClientExceptionFilter = __decorate([
    Catch(Prisma.PrismaClientKnownRequestError),
    __metadata("design:paramtypes", [Object])
], PrismaClientExceptionFilter);
export { PrismaClientExceptionFilter };
//# sourceMappingURL=prisma-exception.filter.js.map