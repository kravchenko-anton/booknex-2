import { AppleAuthDto, AuthOutput, GoogleAuthDto, RefreshDto } from './auth.dto.js';
import { AuthService } from './auth.service.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    googleSign(dto: GoogleAuthDto): Promise<AuthOutput>;
    appleSign(dto: AppleAuthDto): Promise<AuthOutput>;
    refreshToken(dto: RefreshDto): Promise<AuthOutput>;
}
