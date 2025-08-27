import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  test('should return health check', async ({ request }) => {
    const response = await request.get('/');
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('status', 'ok');
    expect(body).toHaveProperty('environment');
    expect(body).toHaveProperty('timestamp');
  });

  test('should return database health check', async ({ request }) => {
    const response = await request.get('/health/db');
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('status', 'ok');
    expect(body).toHaveProperty('database', 'connected');
  });

  test('should get users list', async ({ request }) => {
    const response = await request.get('/users');
    
    expect(response.status()).toBe(200);
    
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    
    // Check if admin user exists
    const adminUser = users.find((user: any) => user.email === 'admin@example.com');
    expect(adminUser).toBeDefined();
    expect(adminUser.username).toBe('admin');
    expect(adminUser.status).toBe('ACTIVE');
    expect(adminUser).not.toHaveProperty('password'); // Password should not be returned
  });

  test('should create a new user', async ({ request }) => {
    const newUser = {
      email: `test${Date.now()}@example.com`,
      username: `testuser${Date.now()}`,
      password: 'testpassword123',
      status: 'ACTIVE'
    };

    const response = await request.post('/users', {
      data: newUser
    });
    
    expect(response.status()).toBe(201);
    
    const createdUser = await response.json();
    expect(createdUser.email).toBe(newUser.email);
    expect(createdUser.username).toBe(newUser.username);
    expect(createdUser.status).toBe('ACTIVE');
    expect(createdUser).not.toHaveProperty('password'); // Password should not be returned
    expect(createdUser).toHaveProperty('id');
    expect(createdUser).toHaveProperty('createdAt');
    expect(createdUser).toHaveProperty('updatedAt');
  });

  test('should login with valid credentials', async ({ request }) => {
    const loginData = {
      email: 'admin@example.com',
      password: 'admin123'
    };

    const response = await request.post('/auth/login', {
      data: loginData
    });
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('user');
    expect(body).toHaveProperty('message', 'Login successful');
    expect(body.user.email).toBe(loginData.email);
    expect(body.user.username).toBe('admin');
    expect(body.user).not.toHaveProperty('password');
  });

  test('should fail login with invalid credentials', async ({ request }) => {
    const loginData = {
      email: 'admin@example.com',
      password: 'wrongpassword'
    };

    const response = await request.post('/auth/login', {
      data: loginData
    });
    
    expect(response.status()).toBe(401);
    
    const body = await response.json();
    expect(body).toHaveProperty('error', 'Invalid credentials');
  });

  test('should fail to create user with missing fields', async ({ request }) => {
    const incompleteUser = {
      email: 'incomplete@example.com'
      // Missing username and password
    };

    const response = await request.post('/users', {
      data: incompleteUser
    });
    
    expect(response.status()).toBe(400);
    
    const body = await response.json();
    expect(body).toHaveProperty('error');
    expect(body.error).toContain('Missing required fields');
  });
});
