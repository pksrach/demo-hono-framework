import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
const prisma = new PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    // Create admin user with bcrypt hashed password
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {
            password: hashedPassword,
            status: 'ACTIVE'
        },
        create: {
            email: 'admin@example.com',
            username: 'admin',
            password: hashedPassword,
            status: 'ACTIVE'
        },
    });
    console.log('✅ Database seeded successfully!');
    console.log('👤 Admin user created:');
    console.log({
        id: adminUser.id,
        email: adminUser.email,
        username: adminUser.username,
        status: adminUser.status,
        createdAt: adminUser.createdAt,
        updatedAt: adminUser.updatedAt
    });
    console.log('🔑 Admin password: admin123');
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
})
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
