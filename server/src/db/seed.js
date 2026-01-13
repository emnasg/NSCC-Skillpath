import prisma from './prismaClient.js';
import { hashPassword } from '../common/utils/password.js';
import { logger } from '../config/logger.js';

async function main() {
  logger.info('Starting database seed...');

  // Create a test user
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      username: 'testuser',
      password: await hashPassword('Test123!@#'),
      firstName: 'Test',
      lastName: 'User',
    },
  });

  logger.info({ userId: testUser.id }, 'Test user created');

  logger.info('Database seed completed');
}

main()
  .catch((e) => {
    logger.error(e, 'Error seeding database');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

