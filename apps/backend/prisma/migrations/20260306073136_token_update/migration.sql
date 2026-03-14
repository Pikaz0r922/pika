/*
  Warnings:

  - A unique constraint covering the columns `[refresh_token]` on the table `token` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `token` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "token" ADD COLUMN     "userId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "token_refresh_token_key" ON "token"("refresh_token");
