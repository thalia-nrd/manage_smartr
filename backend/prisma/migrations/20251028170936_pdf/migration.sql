/*
  Warnings:

  - You are about to drop the column `mainEditRequest` on the `EditRequest` table. All the data in the column will be lost.
  - Added the required column `pdfNumber` to the `EditRequest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "EditRequest" DROP COLUMN "mainEditRequest",
ADD COLUMN     "pdfNumber" TEXT NOT NULL;
