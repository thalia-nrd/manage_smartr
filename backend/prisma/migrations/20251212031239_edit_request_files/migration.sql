/*
  Warnings:

  - You are about to drop the column `fileUrl` on the `EditRequestFiles` table. All the data in the column will be lost.
  - Added the required column `fileId` to the `EditRequestFiles` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fileName` to the `EditRequestFiles` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "EditRequestFiles" DROP COLUMN "fileUrl",
ADD COLUMN     "fileId" TEXT NOT NULL,
ADD COLUMN     "fileName" TEXT NOT NULL;
