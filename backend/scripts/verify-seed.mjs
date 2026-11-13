import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../dist/generated/prisma/client.js'

const prisma = new PrismaClient({
	adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
})

const books = await prisma.book.count()
const publicBooks = await prisma.book.count({ where: { isPublic: true } })
const sample = await prisma.book.findFirst({
	where: { slug: 'frankenstein' },
	select: {
		title: true,
		slug: true,
		isPublic: true,
		picture: true,
		ebook: true,
		genres: { select: { name: true } }
	}
})
console.log(JSON.stringify({ books, publicBooks, sample }, null, 2))
await prisma.$disconnect()
