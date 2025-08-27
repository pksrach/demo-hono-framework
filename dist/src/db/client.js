import { PrismaClient } from '@prisma/client';
import { config } from '../config/env.js';
export const prisma = new PrismaClient({
    log: config.isDevelopment ? ['query', 'info', 'warn', 'error'] : ['error'],
    datasources: {
        db: {
            url: config.database.url
        }
    }
});
// Graceful shutdown
process.on('beforeExit', async () => {
    console.log('Disconnecting from database...');
    await prisma.$disconnect();
});
process.on('SIGINT', async () => {
    console.log('Received SIGINT, disconnecting from database...');
    await prisma.$disconnect();
    process.exit(0);
});
process.on('SIGTERM', async () => {
    console.log('Received SIGTERM, disconnecting from database...');
    await prisma.$disconnect();
    process.exit(0);
});
export default prisma;
