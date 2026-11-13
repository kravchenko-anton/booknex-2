var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
let OptionalJwtGuard = class OptionalJwtGuard extends AuthGuard('jwt') {
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        if (!request.headers?.authorization)
            return true;
        try {
            const result = await super.canActivate(context);
            return Boolean(result);
        }
        catch {
            return true;
        }
    }
    handleRequest(_err, user) {
        return user ?? null;
    }
};
OptionalJwtGuard = __decorate([
    Injectable()
], OptionalJwtGuard);
export { OptionalJwtGuard };
//# sourceMappingURL=optional-jwt.guard.js.map