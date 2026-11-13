import { Body, Controller, Post } from '@nestjs/common'
import { ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger'
import {
	AppleAuthDto,
	AuthOutput,
	GoogleAuthDto,
	RefreshDto
} from './auth.dto.js'
import { AuthService } from './auth.service.js'

@ApiTags('🔐 auth')
@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('/google-sign')
	@ApiOkResponse({
		description: 'Return access and refresh token',
		type: AuthOutput
	})
	@ApiBody({
		type: GoogleAuthDto,
		description: 'Sign in with google account'
	})
	async googleSign(@Body() dto: GoogleAuthDto): Promise<AuthOutput> {
		return this.authService.googleSign(dto)
	}

	@Post('/apple-sign')
	@ApiOkResponse({
		description: 'Return access and refresh token',
		type: AuthOutput
	})
	@ApiBody({
		type: AppleAuthDto,
		description: 'Sign in with Apple account'
	})
	async appleSign(@Body() dto: AppleAuthDto): Promise<AuthOutput> {
		return this.authService.appleSign(dto)
	}

	@Post('/refresh')
	@ApiBody({
		type: RefreshDto,
		description: 'Refresh access token'
	})
	@ApiOkResponse({
		description: 'Return access token',
		type: AuthOutput
	})
	async refreshToken(@Body() dto: RefreshDto): Promise<AuthOutput> {
		return this.authService.refresh(dto.refreshToken)
	}
}
