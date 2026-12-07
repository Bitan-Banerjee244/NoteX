/*
  Warnings:

  - You are about to drop the column `completed` on the `Todo` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "TaskType" AS ENUM ('pending', 'ongoing', 'completed');

-- AlterTable
ALTER TABLE "Todo" DROP COLUMN "completed",
ADD COLUMN     "status" "TaskType" NOT NULL DEFAULT 'pending';
