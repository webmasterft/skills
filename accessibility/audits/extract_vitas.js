const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  console.log('Navigating to https://www.vitas.com/ ...');
  try {
    await page.goto('https://www.vitas.com/', { waitUntil: 'networkidle', timeout: 60000 });
  } catch (err) {
    console.log('Networkidle timed out, proceeding with DOM load...');
  }

  console.log('Extracting top-level landmarks and containers...');
  const elements = await page.evaluate(() => {
    // Select elements that represent primary layout landmarks or main page components
    const selectors = [
      'header',
      'nav',
      'main',
      'footer',
      'aside',
      'section',
      '#header',
      '#footer',
      '#main'
    ];
    
    const foundElements = [];
    const seen = new Set();

    selectors.forEach(sel => {
      const els = document.querySelectorAll(sel);
      els.forEach((el, index) => {
        // Flat structures: if it's a section, or if it is a main container
        const parentLandmark = el.parentElement ? el.parentElement.closest(selectors.join(',')) : null;
        
        const key = el.tagName.toLowerCase() + (el.id ? `#${el.id}` : '') + (el.className ? `.${el.className.split(' ').join('.')}` : '');
        if (!seen.has(el)) {
          seen.add(el);
          foundElements.push({
            tagName: el.tagName.toLowerCase(),
            id: el.id || '',
            className: el.className || '',
            outerHTML: el.outerHTML,
            parentLandmark: parentLandmark ? parentLandmark.tagName.toLowerCase() : null
          });
        }
      });
    });

    return foundElements;
  });

  console.log(`Found ${elements.length} primary layout elements.`);
  
  // Format them into a markdown document for manual inspection
  let markdown = '# VITAS.com Page Structure & Landmarks\n\n';
  markdown += `Generated on: ${new Date().toISOString()}\n\n`;

  elements.forEach((el, index) => {
    const name = el.tagName + (el.id ? ` #${el.id}` : '') + (el.className ? ` .${el.className}` : '');
    markdown += `## Component ${index + 1}: ${name}\n`;
    if (el.parentLandmark) {
      markdown += `*Nested within:* \`<${el.parentLandmark}>\`\n\n`;
    } else {
      markdown += `*Top-Level Landmark / Parent Block*\n\n`;
    }
    markdown += '```html\n' + el.outerHTML + '\n```\n\n';
  });

  // Hardcode output directory to user's desired path
  const targetRoot = 'C:\\Oshyn\\VITAS\\a11y-audits';
  const outputDir = path.join(targetRoot, 'evidence');
  const reportsDir = path.join(targetRoot, 'reports');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  fs.writeFileSync(path.join(outputDir, 'landmarks.md'), markdown);
  console.log('Landmarks saved to C:\\Oshyn\\VITAS\\a11y-audits\\evidence\\landmarks.md');

  console.log('Capturing full accessibility tree...');
  try {
    if (page.accessibility) {
      const snapshot = await page.accessibility.snapshot();
      fs.writeFileSync(path.join(outputDir, 'a11y_tree.json'), JSON.stringify(snapshot, null, 2));
      console.log('Accessibility tree saved to C:\\Oshyn\\VITAS\\a11y-audits\\evidence\\a11y_tree.json');
    } else {
      console.log('page.accessibility is not available in this Playwright version.');
    }
  } catch (a11yErr) {
    console.log('Failed to capture accessibility tree:', a11yErr.message);
  }

  await browser.close();
  console.log('Done.');
})();
