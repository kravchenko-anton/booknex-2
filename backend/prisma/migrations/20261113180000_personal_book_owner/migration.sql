-- DropIndex
DROP INDEX IF EXISTS "Book_title_key";

-- AlterTable
ALTER TABLE "Book" ADD COLUMN "ownerId" TEXT;

-- CreateIndex
CREATE INDEX "book_owner_id_index" ON "Book"("ownerId");

-- AddForeignKey
ALTER TABLE "Book" ADD CONSTRAINT "Book_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
