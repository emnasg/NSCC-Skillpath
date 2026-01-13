import { PrismaClient } from '@prisma/client';
import { logger } from '../config/logger.js';

const prisma = new PrismaClient({
  log: [
    { level: 'query', emit: 'event' },
    { level: 'error', emit: 'stdout' },
    { level: 'warn', emit: 'stdout' },
  ],
});

if (process.env.NODE_ENV === 'development') {
  prisma.$on('query', (e) => {
    logger.debug({ query: e.query, params: e.params, duration: `${e.duration}ms` });
  });
}

// Handle graceful shutdown
let isDisconnecting = false;
const disconnect = async () => {
  if (isDisconnecting) return;
  isDisconnecting = true;
  await prisma.$disconnect();
  logger.info('Prisma client disconnected');
};

process.on('beforeExit', disconnect);
process.on('SIGINT', disconnect);
process.on('SIGTERM', disconnect);

export default prisma;

