const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Navigating to the page...');
  await page.goto('https://www.seiumb.com/benefits/seiu-accidental-death-and-dismemberment-insurance', { waitUntil: 'networkidle' });

  console.log('Extracting sections...');
  const sections = await page.$$eval('section', els => {
    return els.map(el => {
      // Trying to get an ID or class for identification
      const id = el.id || el.className || 'section';
      return { id, html: el.outerHTML };
    });
  });

  console.log(`Found ${sections.length} sections.`);
  let markdown = '# SEIU AD&D Insurance Page Sections\n\n';
  
  sections.forEach((sec, index) => {
    markdown += `## Component ${index + 1}: ${sec.id}\n\n`;
    markdown += '```html\n' + sec.html + '\n```\n\n';
  });

  fs.writeFileSync('sections_add.md', markdown);

  console.log('Capturing accessibility tree...');
  const snapshot = await page.accessibility.snapshot();
  fs.writeFileSync('a11y_tree_add.json', JSON.stringify(snapshot, null, 2));

  console.log('Done.');
  await browser.close();
})();
