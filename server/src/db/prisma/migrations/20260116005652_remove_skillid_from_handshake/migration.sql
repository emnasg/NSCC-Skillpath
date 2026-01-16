/*
  Warnings:

  - You are about to drop the column `skillId` on the `handshakes` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `handshakes` DROP FOREIGN KEY `handshakes_skillId_fkey`;

-- AlterTable
ALTER TABLE `handshakes` DROP COLUMN `skillId`;
