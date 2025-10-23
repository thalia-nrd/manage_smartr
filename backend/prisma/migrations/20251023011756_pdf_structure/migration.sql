-- CreateEnum
CREATE TYPE "UserStatusType" AS ENUM ('active', 'onHold', 'inactive');

-- DropForeignKey
ALTER TABLE "public"."PdfDocument" DROP CONSTRAINT "PdfDocument_orderId_fkey";

-- AlterTable
ALTER TABLE "PdfDocument" ADD COLUMN     "projectId" TEXT,
ALTER COLUMN "orderId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "status" "UserStatusType" NOT NULL DEFAULT 'active';

-- AddForeignKey
ALTER TABLE "PdfDocument" ADD CONSTRAINT "PdfDocument_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PdfDocument" ADD CONSTRAINT "PdfDocument_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;
