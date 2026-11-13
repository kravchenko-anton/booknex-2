-- AlterTable
ALTER TABLE "ReadingHistory" ADD COLUMN "clientSessionId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "ReadingHistory_clientSessionId_key" ON "ReadingHistory"("clientSessionId");
