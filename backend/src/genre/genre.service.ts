import { HttpStatus, Injectable } from '@nestjs/common'
import { globalErrors } from '../shared/errors.js'
import { returnBookObject } from '../book/return.book.object.js'
import { serverError } from '../utils/helpers/server-error.js'
import { PrismaService } from '../utils/services/prisma.service.js'
import { ReturnGenreObject } from './return.genre.object.js'

@Injectable()
export class GenreService {
	constructor(private readonly prisma: PrismaService) {}

	catalog() {
		return this.prisma.genre.findMany({
			select: ReturnGenreObject
		})
	}

	async byId(genreId: string) {
		const genre = await this.prisma.genre.findUnique({
			where: {
				id: genreId
			},
			select: {
				...ReturnGenreObject,
				books: {
					select: returnBookObject,
					where: {
						isPublic: true
					}
				}
			}
		})
		if (!genre)
			throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
		return genre
	}
}
