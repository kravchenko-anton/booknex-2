import type { Prisma } from '../generated/prisma/client.js'

export const ReturnGenreObject: Pick<
	Prisma.GenreSelect,
	'name' | 'id' | 'icon' | 'emoji'
> = {
	name: true,
	icon: true,
	id: true,
	emoji: true
}
