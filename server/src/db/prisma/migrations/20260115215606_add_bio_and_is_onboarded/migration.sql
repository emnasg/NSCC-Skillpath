/*
  Warnings:

  - Added the required column `bio` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `users` ADD COLUMN `bio` VARCHAR(191) NOT NULL,
    ADD COLUMN `isOnboarded` BOOLEAN NOT NULL DEFAULT false;
