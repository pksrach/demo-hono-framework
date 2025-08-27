import { test, expect } from '@playwright/test';

test.describe('Automation Examples', () => {
  test('should generate API report', async ({ request }) => {
    // This is an example of using Playwright for automation beyond testing
    const endpoints = [
      '/',
      '/health/db',
      '/users'
    ];

    const report = [];

    for (const endpoint of endpoints) {
      const startTime = Date.now();
      const response = await request.get(endpoint);
      const endTime = Date.now();
      
      report.push({
        endpoint,
        status: response.status(),
        responseTime: endTime - startTime,
        timestamp: new Date().toISOString()
      });
    }

    // Log the report
    console.log('API Performance Report:', JSON.stringify(report, null, 2));
    
    // Verify all endpoints are responding
    expect(report.every(r => r.status === 200)).toBeTruthy();
    expect(report.every(r => r.responseTime < 5000)).toBeTruthy(); // Under 5 seconds
  });

  test('should monitor API uptime', async ({ request }) => {
    // Simulate monitoring - check API multiple times
    const checks = 3;
    const results = [];

    for (let i = 0; i < checks; i++) {
      const response = await request.get('/');
      results.push({
        check: i + 1,
        status: response.status(),
        success: response.status() === 200,
        timestamp: new Date().toISOString()
      });
      
      // Wait 1 second between checks
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('Uptime Monitor Results:', JSON.stringify(results, null, 2));
    
    // Verify uptime
    const successRate = results.filter(r => r.success).length / results.length;
    expect(successRate).toBe(1); // 100% uptime
  });

  test('should test API under load', async ({ request }) => {
    // Simulate concurrent requests
    const concurrentRequests = 10;
    const promises = [];

    for (let i = 0; i < concurrentRequests; i++) {
      promises.push(request.get('/users'));
    }

    const startTime = Date.now();
    const responses = await Promise.all(promises);
    const endTime = Date.now();

    const allSuccessful = responses.every(r => r.status() === 200);
    const totalTime = endTime - startTime;

    console.log(`Load Test: ${concurrentRequests} concurrent requests in ${totalTime}ms`);
    console.log(`Average response time: ${totalTime / concurrentRequests}ms per request`);

    expect(allSuccessful).toBeTruthy();
    expect(totalTime).toBeLessThan(10000); // Should complete within 10 seconds
  });
});
