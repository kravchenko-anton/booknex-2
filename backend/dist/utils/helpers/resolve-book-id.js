import { HttpStatus } from '@nestjs/common';
import { globalErrors } from '../../shared/errors.js';
import { serverError } from './server-error.js';
export async function resolveBookId(prisma, slugOrId) {
    const book = await prisma.book.findFirst({
        where: {
            OR: [{ slug: slugOrId }, { id: slugOrId }]
        },
        select: { id: true }
    });
    if (!book) {
        throw serverError(HttpStatus.BAD_REQUEST, globalErrors.somethingWrong);
    }
    return book.id;
}
export async function resolveBookIds(prisma, slugOrIds) {
    const unique = [...new Set(slugOrIds.filter(Boolean))];
    if (unique.length === 0)
        return new Map();
    const books = await prisma.book.findMany({
        where: {
            OR: [{ slug: { in: unique } }, { id: { in: unique } }]
        },
        select: { id: true, slug: true }
    });
    const map = new Map();
    for (const book of books) {
        map.set(book.id, book.id);
        map.set(book.slug, book.id);
    }
    return map;
}
//# sourceMappingURL=resolve-book-id.js.map