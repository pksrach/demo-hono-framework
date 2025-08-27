import { chromium } from 'playwright';

async function generateReports() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Generate API response screenshots
    console.log('📸 Generating API documentation screenshots...');
    
    // Screenshot of users endpoint
    await page.goto('http://localhost:3000/users');
    await page.screenshot({ 
      path: 'reports/users-api.png',
      fullPage: true 
    });
    
    // Screenshot of health endpoint
    await page.goto('http://localhost:3000/health/db');
    await page.screenshot({ 
      path: 'reports/health-api.png',
      fullPage: true 
    });

    // Generate PDF report
    console.log('📄 Generating PDF report...');
    await page.goto('http://localhost:3000/');
    await page.pdf({ 
      path: 'reports/api-report.pdf',
      format: 'A4',
      printBackground: true 
    });

    console.log('✅ Reports generated successfully!');
    console.log('📁 Check the reports/ directory');

  } catch (error) {
    console.error('❌ Error generating reports:', error);
  } finally {
    await browser.close();
  }
}

// Run if called directly
if (require.main === module) {
  generateReports();
}

export { generateReports };
