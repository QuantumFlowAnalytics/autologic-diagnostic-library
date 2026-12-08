const { chromium, devices } = require('playwright');
const AxeBuilder = require('axe-core');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const targets = [
    { name: 'desktop-home', url: 'http://127.0.0.1:4173/', viewport: { width: 1365, height: 900 } },
    { name: 'mobile-home', url: 'http://127.0.0.1:4173/', viewport: { width: 390, height: 844 }, isMobile: true },
    { name: 'desktop-symptom-checker', url: 'http://127.0.0.1:4173/diagnostic-assistant/', viewport: { width: 1365, height: 900 } },
    { name: 'mobile-symptom-checker', url: 'http://127.0.0.1:4173/diagnostic-assistant/', viewport: { width: 390, height: 844 }, isMobile: true },
  ];
  const failures = [];
  for (const target of targets) {
    const context = await browser.newContext({ viewport: target.viewport, isMobile: !!target.isMobile });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', error => consoleErrors.push(error.message));
    const response = await page.goto(target.url, { waitUntil: 'networkidle' });
    if (!response || !response.ok()) failures.push(target.name + ': HTTP response not OK');
    const title = await page.title();
    if (!title.trim()) failures.push(target.name + ': missing document title');
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    if (overflow.scrollWidth > overflow.clientWidth + 1) {
      failures.push(target.name + ': horizontal overflow ' + JSON.stringify(overflow));
    }
    const links = await page.locator('a[href]').count();
    if (links < 1) failures.push(target.name + ': no links rendered');
    const axe = await page.evaluate(async () => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.3/axe.min.js';
      document.head.appendChild(script);
      await new Promise((resolve, reject) => { script.onload = resolve; script.onerror = reject; });
      return await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
    }).catch(error => ({ violations: [{ id: 'axe-execution', impact: 'critical', description: error.message, nodes: [] }] }));
    for (const violation of axe.violations) {
      failures.push(target.name + ': axe ' + violation.impact + ' ' + violation.id + ' (' + violation.nodes.length + ' nodes)');
    }
    for (const error of consoleErrors) failures.push(target.name + ': page error ' + error);
    console.log(target.name + ': title="' + title + '", links=' + links + ', axeViolations=' + axe.violations.length + ', viewport=' + JSON.stringify(overflow));
    await context.close();
  }
  await browser.close();
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log('Desktop/mobile browser smoke and WCAG 2.1 A/AA automated accessibility checks passed.');
})();
