-- AlterTable
ALTER TABLE `handshakes` ADD COLUMN `isSkillSwap` BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE `users` ADD COLUMN `xp` INTEGER NOT NULL DEFAULT 0;
