import type { Prisma } from '../generated/prisma/client.js'

export const returnBookObject: Pick<
	Prisma.BookSelect,
	'title' | 'picture' | 'author' | 'id' | 'rating'
> = {
	id: true,
	title: true,
	picture: true,
	author: {
		select: {
			id: true,
			name: true
		}
	},
	rating: true
}
