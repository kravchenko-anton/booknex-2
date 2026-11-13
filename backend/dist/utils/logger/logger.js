var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, Logger } from '@nestjs/common';
import { msToSec } from '../helpers/msToSec.js';
let AppLoggerMiddleware = class AppLoggerMiddleware {
    logger = new Logger('HTTP');
    use(request, response, next) {
        const { method, originalUrl } = request;
        const startAt = process.hrtime();
        response.on('finish', () => {
            const { statusCode } = response;
            const diff = process.hrtime(startAt);
            const responseTime = diff[0] * 1e3 + diff[1] * 1e-6;
            this.logger.log(`${method} ${originalUrl.replace('/api', '')} ${statusCode} ${msToSec(responseTime)}s`);
        });
        next();
    }
};
AppLoggerMiddleware = __decorate([
    Injectable()
], AppLoggerMiddleware);
export { AppLoggerMiddleware };
//# sourceMappingURL=logger.js.map