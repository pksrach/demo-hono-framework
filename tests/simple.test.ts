import { test, expect } from '@playwright/test';

test.describe('Simple API Tests', () => {
  test('health check should work', async ({ request }) => {
    const response = await request.get('http://localhost:3000/');
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    console.log('Health check response:', data);
    expect(data.status).toBe('ok');
  });

  test('should test API performance', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('http://localhost:3000/users');
    const end = Date.now();
    
    const responseTime = end - start;
    console.log(`API Response time: ${responseTime}ms`);
    
    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(1000); // Should respond within 1 second
  });
});
