import type { Prisma } from '../generated/prisma/client.js'

export const returnUserObject: Pick<Prisma.UserSelect, 'email' | 'id'> = {
	id: true,
	email: true
}
