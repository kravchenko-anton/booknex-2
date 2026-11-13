import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { resolveCliStoragePath } from './cli-storage.js';
import { restoreStandardEbooksCatalog } from './restore-se-epubs.helper.js';
function readFlagValue(args, name) {
    const prefix = `--${name}=`;
    const inline = args.find(arg => arg.startsWith(prefix));
    if (inline) {
        return inline.slice(prefix.length).trim() || undefined;
    }
    const idx = args.indexOf(`--${name}`);
    if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) {
        return args[idx + 1].trim() || undefined;
    }
    return undefined;
}
async function main() {
    const databaseUrl = process.env.DATABASE_URL;
    const storagePath = resolveCliStoragePath();
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const onlySlug = readFlagValue(args, 'slug');
    const rawLimit = readFlagValue(args, 'limit');
    const limit = rawLimit ? Number.parseInt(rawLimit, 10) : undefined;
    if (!databaseUrl) {
        throw new Error('DATABASE_URL is required');
    }
    console.log(`[restore:se-epubs] STORAGE_PATH=${storagePath} dryRun=${dryRun}${onlySlug ? ` slug=${onlySlug}` : ''}${limit ? ` limit=${limit}` : ''}`);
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
                    ebook: true,
                    isPublic: true,
                    ownerId: true,
                    author: { select: { name: true } }
                }
            });
            return books.map(book => ({
                id: book.id,
                slug: book.slug,
                title: book.title,
                authorName: book.author.name,
                ebook: book.ebook,
                isPublic: book.isPublic,
                ownerId: book.ownerId
            }));
        },
        async updateBookEpubMetadata(bookId, data) {
            await prisma.book.update({
                where: { id: bookId },
                data
            });
        }
    };
    try {
        const summary = await restoreStandardEbooksCatalog({
            db,
            storagePath,
            dryRun,
            onlySlug,
            limit
        });
        console.log('[restore:se-epubs] done:', summary);
        if (summary.failed > 0) {
            process.exitCode = 1;
        }
    }
    finally {
        await prisma.$disconnect();
    }
}
main().catch(error => {
    console.error('[restore:se-epubs] fatal', error);
    process.exit(1);
});
//# sourceMappingURL=restore-se-epubs.js.map