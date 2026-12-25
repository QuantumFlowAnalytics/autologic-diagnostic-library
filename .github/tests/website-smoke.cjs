const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const targets = [
    { name: 'desktop-home', url: 'http://127.0.0.1:4173/', viewport: { width: 1365, height: 900 } },
    { name: 'mobile-home', url: 'http://127.0.0.1:4173/', viewport: { width: 390, height: 844 }, isMobile: true },
    { name: 'desktop-symptom-checker', url: 'http://127.0.0.1:4173/diagnostic-assistant/', viewport: { width: 1365, height: 900 } },
    { name: 'mobile-symptom-checker', url: 'http://127.0.0.1:4173/diagnostic-assistant/', viewport: { width: 390, height: 844 }, isMobile: true },
    { name: 'desktop-car-help', url: 'http://127.0.0.1:4173/car-help/', viewport: { width: 1365, height: 900 } },
    { name: 'mobile-car-help', url: 'http://127.0.0.1:4173/car-help/', viewport: { width: 390, height: 844 }, isMobile: true },
    { name: 'guides-index', url: 'http://127.0.0.1:4173/guides/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-obd2-fault-codes', url: 'http://127.0.0.1:4173/guides/obd2-fault-code-guide/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-how-to-use-scanner', url: 'http://127.0.0.1:4173/guides/how-to-use-obd2-scanner/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-engine-management-light', url: 'http://127.0.0.1:4173/guides/why-is-my-engine-management-light-on/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-engine-light-runs-fine', url: 'http://127.0.0.1:4173/guides/engine-light-on-but-car-runs-fine/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-clear-check-engine-light', url: 'http://127.0.0.1:4173/guides/how-to-clear-check-engine-light/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-p0300-misfire', url: 'http://127.0.0.1:4173/guides/p0300-random-misfire-diagnostic-guide/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-p0171-lean', url: 'http://127.0.0.1:4173/guides/p0171-lean-at-idle-diagnostic-example/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-cold-weather-start', url: 'http://127.0.0.1:4173/guides/car-wont-start-cold-weather/', viewport: { width: 1365, height: 900 } },
    { name: 'guide-flat-battery', url: 'http://127.0.0.1:4173/guides/car-battery-keeps-going-flat/', viewport: { width: 1365, height: 900 } },
    { name: 'winter-diagnostic-challenge', url: 'http://127.0.0.1:4173/winter-diagnostic-challenge/', viewport: { width: 1365, height: 900 } },
    { name: 'electric-vehicle-diagnostics-desktop', url: 'http://127.0.0.1:4173/electric-vehicle-diagnostics/', viewport: { width: 1365, height: 900 }, requiredText: ['Educational reference only.', 'appropriately trained, authorised and equipped personnel', 'development in progress'] },
    { name: 'electric-vehicle-diagnostics-mobile', url: 'http://127.0.0.1:4173/electric-vehicle-diagnostics/', viewport: { width: 390, height: 844 }, isMobile: true, requiredText: ['Educational reference only.', 'appropriately trained, authorised and equipped personnel', 'development in progress'] },
    { name: 'electrical-foundations-desktop', url: 'http://127.0.0.1:4173/electrical-foundations/', viewport: { width: 1365, height: 900 }, requiredText: ['Engineering boundaries', 'This guide does not authorise traction-battery', 'PDF download is intentionally not active at this review stage.'] },
    { name: 'electrical-foundations-mobile', url: 'http://127.0.0.1:4173/electrical-foundations/', viewport: { width: 390, height: 844 }, isMobile: true, requiredText: ['Engineering boundaries', 'This guide does not authorise traction-battery', 'PDF download is intentionally not active at this review stage.'] },
    { name: 'virtual-workshop', url: 'http://127.0.0.1:4173/virtual-workshop/', viewport: { width: 1365, height: 900 } },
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
    if (target.requiredText) {
      const bodyText = await page.locator('body').innerText();
      for (const phrase of target.requiredText) {
        if (!bodyText.includes(phrase)) failures.push(target.name + ': required safety/publication text missing: ' + phrase);
      }
    }
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    if (overflow.scrollWidth > overflow.clientWidth + 1) {
      failures.push(target.name + ': horizontal overflow ' + JSON.stringify(overflow));
    }
    const links = await page.locator('a[href]').count();
    if (links < 1) failures.push(target.name + ': no links rendered');
    if (target.name === 'desktop-home' || target.name === 'mobile-home') {
      const toolkitLink = page.locator('a[href*="payhip.com/b/tiKwM"]').first();
      if (await toolkitLink.count() !== 1) {
        failures.push(target.name + ': main £19.99 toolkit purchase link missing');
      }
    }
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const axe = await page.evaluate(async () =>
      await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })
    ).catch(error => ({ violations: [{ id: 'axe-execution', impact: 'critical', description: error.message, nodes: [] }] }));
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
