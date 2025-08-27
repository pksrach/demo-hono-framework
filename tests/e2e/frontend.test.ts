import { test, expect } from '@playwright/test';

test.describe('E2E Tests', () => {
  test('should load API documentation page (if exists)', async ({ page }) => {
    // This is an example of what you could test if you had a frontend
    await page.goto('/');
    
    // For now, this will test that the API returns JSON
    const response = await page.waitForResponse(response => 
      response.url().includes('/') && response.status() === 200
    );
    
    expect(response.status()).toBe(200);
  });

  test('should handle API response in browser', async ({ page }) => {
    // Test API endpoint in browser context
    const response = await page.goto('/users');
    expect(response?.status()).toBe(200);
    
    // Check if browser receives JSON
    const content = await page.textContent('body');
    expect(content).toBeTruthy();
    
    // Try to parse as JSON
    const jsonData = JSON.parse(content || '[]');
    expect(Array.isArray(jsonData)).toBeTruthy();
  });

  test('should test health endpoint in browser', async ({ page }) => {
    const response = await page.goto('/health/db');
    expect(response?.status()).toBe(200);
    
    const content = await page.textContent('body');
    const healthData = JSON.parse(content || '{}');
    
    expect(healthData.status).toBe('ok');
    expect(healthData.database).toBe('connected');
  });
});
