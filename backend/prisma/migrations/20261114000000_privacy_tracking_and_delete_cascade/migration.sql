-- Privacy: analytics consent + Sign in with Apple token storage for revocation
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "trackingEnabled" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "appleRefreshToken" TEXT;

-- Account deletion: cascade user-owned rows (Apple Guideline 5.1.1(v))
ALTER TABLE "Reaction" DROP CONSTRAINT IF EXISTS "Reaction_userId_fkey";
ALTER TABLE "Reaction" DROP CONSTRAINT IF EXISTS "Reaction_bookId_fkey";
ALTER TABLE "Reaction" DROP CONSTRAINT IF EXISTS "Reaction_bookSlug_fkey";
ALTER TABLE "Reaction" ADD CONSTRAINT "Reaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Reaction" ADD CONSTRAINT "Reaction_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ReadingHistory" DROP CONSTRAINT IF EXISTS "ReadingHistory_userId_fkey";
ALTER TABLE "ReadingHistory" DROP CONSTRAINT IF EXISTS "ReadingHistory_bookId_fkey";
ALTER TABLE "ReadingHistory" DROP CONSTRAINT IF EXISTS "ReadingHistory_bookSlug_fkey";
ALTER TABLE "ReadingHistory" ADD CONSTRAINT "ReadingHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReadingHistory" ADD CONSTRAINT "ReadingHistory_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Impression" DROP CONSTRAINT IF EXISTS "Impression_userId_fkey";
ALTER TABLE "Impression" DROP CONSTRAINT IF EXISTS "Impression_bookId_fkey";
ALTER TABLE "Impression" ADD CONSTRAINT "Impression_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Impression" ADD CONSTRAINT "Impression_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;
