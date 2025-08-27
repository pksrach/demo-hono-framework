import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cLogger } from './utils/logger.js';
import { config } from './config/env.js';
import { prisma } from './db/client.js';
import bcrypt from 'bcrypt';
const app = new Hono();
app.use(logger(cLogger));
// Health check route
app.get('/', (c) => {
    return c.json({
        status: 'ok',
        environment: config.nodeEnv,
        timestamp: new Date().toISOString()
    });
});
// Database health check
app.get('/health/db', async (c) => {
    try {
        await prisma.$queryRaw `SELECT 1`;
        return c.json({ status: 'ok', database: 'connected' });
    }
    catch (error) {
        return c.json({
            status: 'error',
            database: 'disconnected',
            error: config.isDevelopment ? error : 'Database connection failed'
        }, 500);
    }
});
// Get all users
app.get('/users', async (c) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                username: true,
                status: true,
                createdAt: true,
                updatedAt: true
                // Note: password is excluded for security
            }
        });
        return c.json(users);
    }
    catch (error) {
        return c.json({
            error: config.isDevelopment ? error : 'Failed to fetch users'
        }, 500);
    }
});
// Create new user
app.post('/users', async (c) => {
    try {
        const body = await c.req.json();
        // Validate required fields
        if (!body.email || !body.username || !body.password) {
            return c.json({
                error: 'Missing required fields: email, username, password'
            }, 400);
        }
        // Hash password
        const hashedPassword = await bcrypt.hash(body.password, 10);
        const user = await prisma.user.create({
            data: {
                email: body.email,
                username: body.username,
                password: hashedPassword,
                status: body.status || 'ACTIVE'
            },
            select: {
                id: true,
                email: true,
                username: true,
                status: true,
                createdAt: true,
                updatedAt: true
                // Note: password is excluded from response
            }
        });
        return c.json(user, 201);
    }
    catch (error) {
        return c.json({
            error: config.isDevelopment ? error : 'Failed to create user'
        }, 500);
    }
});
// User login endpoint
app.post('/auth/login', async (c) => {
    try {
        const body = await c.req.json();
        if (!body.email || !body.password) {
            return c.json({
                error: 'Email and password are required'
            }, 400);
        }
        // Find user by email
        const user = await prisma.user.findUnique({
            where: { email: body.email }
        });
        if (!user) {
            return c.json({
                error: 'Invalid credentials'
            }, 401);
        }
        // Check password
        const isValidPassword = await bcrypt.compare(body.password, user.password);
        if (!isValidPassword) {
            return c.json({
                error: 'Invalid credentials'
            }, 401);
        }
        // Check if user is active
        if (user.status !== 'ACTIVE') {
            return c.json({
                error: 'Account is not active'
            }, 401);
        }
        // Return user info (excluding password)
        return c.json({
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                status: user.status
            },
            message: 'Login successful'
        });
    }
    catch (error) {
        return c.json({
            error: config.isDevelopment ? error : 'Login failed'
        }, 500);
    }
});
serve({
    fetch: app.fetch,
    port: config.server.port
}, (info) => {
    console.log(`🚀 Server is running on http://localhost:${info.port}`);
    console.log(`📊 Environment: ${config.nodeEnv}`);
    console.log(`🗄️  Database: PostgreSQL`);
    console.log(`👤 Admin credentials: admin@example.com / admin123`);
});
