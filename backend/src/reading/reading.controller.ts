import { GptExplain, TranslateText } from './reading.dto.js'
import { Body, Controller, Post } from '@nestjs/common'
import { ApiBody } from '@nestjs/swagger'
import { ReadingService } from './reading.service.js'

@Controller('reading')
export class ReadingController {
	constructor(private readonly readingService: ReadingService) {}

	@Post('/gpt-explain')
	@ApiBody({ type: GptExplain })
	gptExplain(@Body() dto: GptExplain) {
		return this.readingService.gptExplain(dto)
	}

	@Post('/translate')
	@ApiBody({ type: TranslateText })
	translate(@Body() dto: TranslateText) {
		return this.readingService.translateText(dto)
	}
}
