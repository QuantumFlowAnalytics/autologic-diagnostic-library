const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  const errors = [];
  const base = 'http://127.0.0.1:4173';

  async function freshContext() {
    const context = await browser.newContext();
    await context.route('https://www.googletagmanager.com/gtag/js**', route =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* GA4 network stub for deterministic consent tests */' })
    );
    return context;
  }

  try {
    // Rejection must persist and must never inject the Google tag.
    {
      const context = await freshContext();
      const page = await context.newPage();
      let googleTagRequests = 0;
      page.on('request', request => {
        if (request.url().includes('googletagmanager.com/gtag/js')) googleTagRequests++;
      });
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      await page.locator('#al-consent-reject').click();
      const rejected = await page.evaluate(() => ({
        choice: localStorage.getItem('autologic_analytics_consent_v1'),
        started: !!window.__autoLogicAnalyticsStarted,
        tag: !!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')
      }));
      if (rejected.choice !== 'rejected' || rejected.started || rejected.tag) failures.push('Reject: choice not stored or analytics started.');
      await page.reload({ waitUntil: 'networkidle' });
      if (await page.locator('#autologic-analytics-consent').count()) failures.push('Reject: consent banner reappeared after saved rejection.');
      if (googleTagRequests !== 0) failures.push('Reject: Google tag requested.');
      await context.close();
      console.log('Consent rejection: persisted; no GA tag requested.');
    }

    // Acceptance must start GA4 and both expected CTA events must enter dataLayer.
    {
      const context = await freshContext();
      const page = await context.newPage();
      let googleTagRequests = 0;
      page.on('request', request => {
        if (request.url().includes('googletagmanager.com/gtag/js')) googleTagRequests++;
      });
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      await page.locator('#al-consent-accept').click();
      await page.waitForFunction(() => !!window.__autoLogicAnalyticsStarted && !!window.gtag);
      const tagPresent = await page.locator('script[src*="googletagmanager.com/gtag/js"]').count();
      if (!tagPresent || googleTagRequests !== 1) failures.push('Accept: Google tag was not requested exactly once.');
      const toolkit = page.locator('a[href*="payhip.com/b/tiKwM"]').first();
      if (await toolkit.count() !== 1) failures.push('Toolkit checkout CTA not found on homepage.');
      else {
        await toolkit.evaluate(el => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ctrlKey: true })));
        const names = await page.evaluate(() => (window.dataLayer || []).map(args => Array.from(args)).filter(args => args[0] === 'event').map(args => args[1]));
        if (!names.includes('toolkit_checkout_click')) failures.push('Toolkit click event missing from dataLayer.');
        if (!names.includes('website_cta_click')) failures.push('Website CTA event missing from dataLayer.');
      }
      await page.reload({ waitUntil: 'networkidle' });
      if (await page.locator('#autologic-analytics-consent').count()) failures.push('Accept: consent banner reappeared after saved acceptance.');
      if (!(await page.evaluate(() => !!window.__autoLogicAnalyticsStarted))) failures.push('Accept: saved acceptance did not restart analytics after reload.');
      await page.goto(base + '/privacy/', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Change analytics preferences' }).click();
      await page.waitForSelector('#autologic-analytics-consent');
      const withdrawn = await page.evaluate(() => localStorage.getItem('autologic_analytics_consent_v1'));
      if (withdrawn !== null) failures.push('Withdraw: saved consent choice was not cleared.');
      if (await page.evaluate(() => !!window.__autoLogicAnalyticsStarted)) failures.push('Withdraw: analytics remained active after consent was withdrawn and page reloaded.');
      await context.close();
      console.log('Consent acceptance: GA tag loaded; toolkit and CTA events queued; saved choice persisted; withdrawal reopened consent.');
    }
  } catch (error) {
    errors.push(error.stack || error.message);
  } finally {
    await browser.close();
  }

  if (errors.length || failures.length) {
    console.error([...errors, ...failures].join('\n'));
    process.exit(1);
  }
  console.log('GA4 browser consent and CTA tests passed.');
})();
