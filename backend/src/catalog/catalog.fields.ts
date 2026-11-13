/* eslint-disable unicorn/prefer-spread */
import { Prisma } from '../generated/prisma/client.js'
import { validator } from '../utils/validation/validator.js'

export const catalogSearchFields = (query: string) =>
	validator<Prisma.BookWhereInput>()({
		isPublic: true,
		OR: Array.from([
			{
				title: {
					mode: 'insensitive',
					contains: query
				}
			}
		])
	})
