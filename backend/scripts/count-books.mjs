import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../dist/generated/prisma/client.js'

const prisma = new PrismaClient({
	adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
})

const books = await prisma.book.count()
const publicBooks = await prisma.book.count({ where: { isPublic: true } })
const genres = await prisma.genre.count()
const authors = await prisma.author.count()
const sample = await prisma.book.findFirst({
	where: { slug: 'frankenstein' },
	select: {
		title: true,
		isPublic: true,
		ebook: true,
		picture: true,
		genres: { select: { name: true } }
	}
})
console.log({ books, publicBooks, genres, authors, sample })
await prisma.$disconnect()
