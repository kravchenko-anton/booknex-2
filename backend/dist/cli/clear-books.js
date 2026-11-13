import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
});
async function main() {
    const deletedReactions = await prisma.reaction.deleteMany({});
    const deletedHistory = await prisma.readingHistory.deleteMany({});
    const deletedBooks = await prisma.book.deleteMany({});
    const deletedAuthors = await prisma.author.deleteMany({});
    console.log({
        deletedReactions: deletedReactions.count,
        deletedHistory: deletedHistory.count,
        deletedBooks: deletedBooks.count,
        deletedAuthors: deletedAuthors.count
    });
}
main()
    .catch(error => {
    console.error(error);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=clear-books.js.map