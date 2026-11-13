import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { resolveCliStoragePath } from './cli-storage.js';
import { migrateStoredBooksToEpub } from './migrate-json-to-epub.helper.js';
async function main() {
    const databaseUrl = process.env.DATABASE_URL;
    const storagePath = resolveCliStoragePath();
    const dryRun = process.argv.includes('--dry-run');
    if (!databaseUrl) {
        throw new Error('DATABASE_URL is required');
    }
    console.log(`[migrate:epub] STORAGE_PATH=${storagePath} dryRun=${dryRun}`);
    const prisma = new PrismaClient({
        adapter: new PrismaPg({ connectionString: databaseUrl })
    });
    const db = {
        async findAllBooks() {
            const books = await prisma.book.findMany({
                orderBy: { createdAt: 'asc' },
                select: {
                    id: true,
                    slug: true,
                    title: true,
                    description: true,
                    picture: true,
                    ebook: true,
                    author: { select: { name: true } }
                }
            });
            return books.map(book => ({
                id: book.id,
                slug: book.slug,
                title: book.title,
                description: book.description,
                picture: book.picture,
                ebook: book.ebook,
                authorName: book.author.name
            }));
        },
        async updateBookEbook(bookId, newEbookPath) {
            await prisma.book.update({
                where: { id: bookId },
                data: { ebook: newEbookPath }
            });
        }
    };
    try {
        const summary = await migrateStoredBooksToEpub({
            db,
            storagePath,
            dryRun
        });
        console.log('[migrate:epub] done:', summary);
        if (summary.failed > 0) {
            process.exitCode = 1;
        }
    }
    finally {
        await prisma.$disconnect();
    }
}
main().catch(error => {
    console.error('[migrate:epub] fatal', error);
    process.exit(1);
});
//# sourceMappingURL=migrate-json-to-epub.js.map