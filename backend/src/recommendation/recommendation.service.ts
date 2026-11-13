import { ReturnGenreObject } from '../genre/return.genre.object.js'
import { HttpStatus, Injectable, Optional } from '@nestjs/common'
import { PosthogService } from '../posthog/posthog.service.js'
import { adminErrors } from '../shared/errors.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import type { UpdateRecommendationDto } from './recommendation.dto.js'

@Injectable()
export class RecommendationService {
	constructor(
		private prisma: PrismaService,
		@Optional() private readonly posthog?: PosthogService
	) {}

	async userSelectedGenresById(userId: string) {
		const userSelectedGenres = await this.prisma.user.findUnique({
			where: {
				id: userId
			},
			select: {
				selectedGenres: {
					select: ReturnGenreObject
				}
			}
		})
		return userSelectedGenres?.selectedGenres || []
	}

	async updateSelectedGenres(id: string, dto: UpdateRecommendationDto) {
		await this.checkUserExist(id)
		const selectedGenres = await this.prisma.genre.findMany({
			where: {
				id: {
					in: dto.genreSlugs
				}
			},
			select: {
				id: true,
				name: true
			}
		})

		const updatedUser = await this.prisma.user.update({
			where: { id },
			data: {
				selectedGenres: {
					set: selectedGenres.map(genre => ({ id: genre.id }))
				}
			},
			select: {
				email: true
			}
		})

		const genreNames = selectedGenres.map(genre => genre.name)
		this.posthog?.setPersonProperties(updatedUser.email, {
			selected_genres: genreNames,
			selected_genres_count: genreNames.length
		})
		this.posthog?.capture({
			distinctId: updatedUser.email,
			event: 'recommendations_updated_server',
			properties: {
				genres_count: genreNames.length,
				genre_names: genreNames
			}
		})
	}

	private async checkUserExist(id: string) {
		const userExist = await this.prisma.user.findUnique({
			where: { id: id },
			select: {
				id: true
			}
		})
		if (!userExist)
			throw serverError(HttpStatus.BAD_REQUEST, adminErrors.userNotFound)
		return !!userExist
	}
}
