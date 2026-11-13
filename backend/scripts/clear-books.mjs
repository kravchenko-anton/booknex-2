import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../dist/generated/prisma/client.js'

const prisma = new PrismaClient({
	adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
})

const deletedReactions = await prisma.reaction.deleteMany({})
const deletedHistory = await prisma.readingHistory.deleteMany({})
// Disconnect many-to-many by clearing book relations via delete books
const deletedBooks = await prisma.book.deleteMany({})
const deletedAuthors = await prisma.author.deleteMany({})

console.log({
	deletedReactions: deletedReactions.count,
	deletedHistory: deletedHistory.count,
	deletedBooks: deletedBooks.count,
	deletedAuthors: deletedAuthors.count
})
await prisma.$disconnect()
