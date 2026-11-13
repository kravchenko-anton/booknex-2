import type { Prisma } from '../generated/prisma/client.js'

export const returnReactionObject: Pick<Prisma.ReactionSelect, 'type'> = {
	type: true
}
