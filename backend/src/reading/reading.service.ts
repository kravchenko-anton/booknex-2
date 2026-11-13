import type { GptExplain, TranslateText } from './reading.dto.js'
import type { EnvConfig } from '../utils/config/env-config.js'
import { serverError } from '../utils/helpers/server-error.js'
import { HttpStatus, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import axios from 'axios'

type LibreTranslateResponse = {
	translatedText: string
	detectedLanguage?: {
		language?: string
	}
}

const toLibreLang = (code: string) => code.trim().toLowerCase().split('-')[0]

@Injectable()
export class ReadingService {
	constructor(private readonly configService: ConfigService<EnvConfig>) {}

	async translateText(dto: TranslateText) {
		const base = this.configService
			.getOrThrow('LIBRETRANSLATE_URL')
			.replace(/\/$/, '')
		const apiKey = this.configService.get('LIBRETRANSLATE_API_KEY')

		try {
			const { data } = await axios.post<LibreTranslateResponse>(
				`${base}/translate`,
				{
					q: dto.text,
					source: 'auto',
					target: toLibreLang(dto.targetLang),
					format: 'text',
					...(apiKey ? { api_key: apiKey } : {})
				}
			)
			return {
				text: data.translatedText,
				detectedSourceLang: (
					data.detectedLanguage?.language ?? 'auto'
				).toUpperCase()
			}
		} catch {
			throw serverError(HttpStatus.BAD_GATEWAY, 'Failed to translate text')
		}
	}

	async gptExplain(_dto: GptExplain) {
		throw serverError(
			HttpStatus.NOT_IMPLEMENTED,
			'Book explanations are unavailable'
		)
	}
}
