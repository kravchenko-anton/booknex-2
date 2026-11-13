import { AuthGuard } from '@nestjs/passport';
export class JwtGuard extends AuthGuard('jwt') {
}
export class MockJwtGuard extends AuthGuard('jwt') {
    canActivate() {
        return true;
    }
}
//# sourceMappingURL=jwt.guard.js.map