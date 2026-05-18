const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Navigating to the page...');
  await page.goto('https://www.seiumb.com/benefits/seiu-personal-loan', { waitUntil: 'networkidle' });

  console.log('Extracting sections...');
  const sections = await page.$$eval('section', els => {
    return els.map(el => {
      // Trying to get an ID or class for identification
      const id = el.id || el.className || 'section';
      return { id, html: el.outerHTML };
    });
  });

  console.log(`Found ${sections.length} sections.`);
  let markdown = '# SEIU Personal Loan Page Sections\n\n';
  
  sections.forEach((sec, index) => {
    // Skip likely header/footer if they are sections, but they are usually <header> and <footer>
    markdown += `## Component ${index + 1}: ${sec.id}\n\n`;
    markdown += '```html\n' + sec.html + '\n```\n\n';
  });

  fs.writeFileSync('sections.md', markdown);

  console.log('Capturing accessibility tree...');
  const snapshot = await page.accessibility.snapshot();
  fs.writeFileSync('a11y_tree.json', JSON.stringify(snapshot, null, 2));

  console.log('Done.');
  await browser.close();
})();
