/*
  Warnings:

  - Made the column `siteAddress` on table `Project` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "architecturalDrawingsUrl" TEXT,
ADD COLUMN     "structuralDrawingsUrl" TEXT,
ALTER COLUMN "siteAddress" SET NOT NULL,
ALTER COLUMN "numberOfPdfs" DROP NOT NULL,
ALTER COLUMN "startDate" DROP NOT NULL,
ALTER COLUMN "endDate" DROP NOT NULL;
