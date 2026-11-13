import { ReturnGenreObject } from '../genre/return.genre.object.js';
import { validator } from '../utils/validation/validator.js';
import { slugify } from '../shared/helpers/slugify.js';
export const infoBySlug = validator()({
    title: true,
    slug: true,
    isPublic: true,
    id: true,
    chapters: true,
    picture: true,
    author: {
        select: {
            id: true,
            name: true
        }
    },
    description: true,
    readingTime: true,
    rating: true,
    genres: { select: ReturnGenreObject }
});
export const infoBySlugAdminFields = (bookId) => validator()({
    id: true,
    chapters: true,
    title: true,
    picture: true,
    recommendable: true,
    author: true,
    slug: true,
    createdAt: true,
    updatedAt: true,
    rating: true,
    pagesCount: true,
    readingTime: true,
    genres: {
        select: ReturnGenreObject
    },
    ebook: true,
    description: true,
    isPublic: true,
    _count: {
        select: {
            finishedBy: true,
            readingBy: true,
            savedBy: true
        }
    },
    readingHistory: {
        where: {
            bookId: bookId
        },
        orderBy: {
            endDate: 'asc'
        },
        select: {
            endDate: true,
            progressDelta: true,
            readingTimeMs: true,
            scrollPosition: true,
            startDate: true
        }
    }
});
export const bookCatalogFields = ({ page, perPage, searchTerm }) => ({
    take: perPage,
    select: validator()({
        author: true,
        chapters: true,
        title: true,
        slug: true,
        picture: true,
        id: true,
        genres: { select: ReturnGenreObject },
        readingTime: true,
        rating: true,
        isPublic: true,
        description: true,
        mainGenre: {
            select: ReturnGenreObject
        }
    }),
    orderBy: {
        isPublic: 'asc'
    },
    ...(page && {
        skip: page * perPage
    }),
    ...(searchTerm && {
        where: {
            title: {
                contains: searchTerm
            }
        },
        ...(searchTerm && {
            where: {
                id: searchTerm
            }
        })
    })
});
export const bookCreateFields = ({ dto, genreIds, mainGenreId, ebookName, readingTime, chaptersCount, pagesCount }) => validator()({
    pagesCount: pagesCount,
    slug: dto.slug || slugify(dto.title),
    chapters: chaptersCount,
    title: dto.title,
    picture: dto.picture,
    rating: dto.rating,
    readingTime: readingTime,
    description: dto.description,
    ebook: ebookName,
    author: {
        connect: {
            id: dto.authorId
        }
    },
    keyPoints: dto.keyPoints,
    genres: {
        connect: genreIds
    },
    mainGenre: {
        connect: {
            id: mainGenreId
        }
    }
});
//# sourceMappingURL=book.fields.js.map