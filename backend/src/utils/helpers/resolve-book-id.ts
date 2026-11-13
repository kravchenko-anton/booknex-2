import { HttpStatus } from '@nestjs/common'
import { globalErrors } from '../../shared/errors.js'
import type { PrismaService } from '../services/prisma.service.js'
import { serverError } from './server-error.js'

export async function resolveBookId(
	prisma: PrismaService,
	slugOrId: string
): Promise<string> {
	const book = await prisma.book.findFirst({
		where: {
			OR: [{ slug: slugOrId }, { id: slugOrId }]
		},
		select: { id: true }
	})
	if (!book) {
		throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong)
	}
	return book.id
}

export async function resolveBookIds(
	prisma: PrismaService,
	slugOrIds: string[]
): Promise<Map<string, string>> {
	const unique = [...new Set(slugOrIds.filter(Boolean))]
	if (unique.length === 0) return new Map()

	const books = await prisma.book.findMany({
		where: {
			OR: [{ slug: { in: unique } }, { id: { in: unique } }]
		},
		select: { id: true, slug: true }
	})

	const map = new Map<string, string>()
	for (const book of books) {
		map.set(book.id, book.id)
		map.set(book.slug, book.id)
	}
	return map
}
