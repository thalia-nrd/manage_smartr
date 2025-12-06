/*
  Warnings:

  - You are about to drop the column `architecturalDrawingsUrl` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `structuralDrawingsUrl` on the `Project` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Project" DROP COLUMN "architecturalDrawingsUrl",
DROP COLUMN "structuralDrawingsUrl",
ADD COLUMN     "architecturalDrawingsFileName" TEXT,
ADD COLUMN     "architecturalDrawingsPath" TEXT,
ADD COLUMN     "structuralDrawingsFileName" TEXT,
ADD COLUMN     "structuralDrawingsPath" TEXT;
