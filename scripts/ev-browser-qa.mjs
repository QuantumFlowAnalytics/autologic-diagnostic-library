import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const mime = { ".html":"text/html; charset=utf-8", ".svg":"image/svg+xml", ".md":"text/markdown; charset=utf-8" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const relative = pathname === "/" ? "/ev-diagnostics/index.html" : pathname;
  const file = path.resolve(process.cwd(), "." + relative);
  if (!file.startsWith(process.cwd() + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end("Not found"); return;
  }
  res.writeHead(200, { "content-type": mime[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const failures = [];
const consoleErrors = [];
page.on("pageerror", e => consoleErrors.push(e.message));
page.on("console", msg => { if (msg.type() === "error") consoleErrors.push(msg.text()); });
async function check(name, fn) {
  try { await fn(); console.log("PASS " + name); }
  catch (e) { failures.push(name + ": " + e.message); console.log("FAIL " + name + ": " + e.message); }
}
try {
  await check("Overview loads and presents all numbered modules", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
    if (!(await page.title()).includes("EV Diagnostics")) throw new Error("Unexpected page title");
    for (const n of ["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]) {
      if (!(await page.locator("body").innerText()).includes(n + " ·")) throw new Error("Missing module " + n);
    }
  });
  await check("Component photographs load and are individually labelled", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
    await page.locator("#t-components").click();
    const images = page.locator("#p-components img");
    const count = await images.count();
    if (count < 5) throw new Error("Expected at least five component/assembly images; found " + count);
    for (let i=0;i<count;i++) {
      await images.nth(i).scrollIntoViewIfNeeded();
      await images.nth(i).waitFor({ state: "visible" });
    }
    await page.waitForTimeout(1500);
    const imageStates = await images.evaluateAll(nodes => nodes.map(img => ({src:img.currentSrc,w:img.naturalWidth,h:img.naturalHeight,alt:img.alt,complete:img.complete})));
    const broken = imageStates.filter(img => !img.w || !img.h || !img.alt);
    if (broken.length) throw new Error("Images failed to load or lack alt text: " + JSON.stringify(broken));
  });
  await check("Symptom explorer updates evidence for charging", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/pathway-explorer.html");
    await page.locator('button[data-id="charge"]').click();
    if (!(await page.locator("#result").innerText()).includes("Charging concern")) throw new Error("Charging pathway did not render");
    if (await page.locator('button[data-id="charge"]').getAttribute("aria-pressed") !== "true") throw new Error("Selected state not updated");
  });
  await check("Data visualiser switches tabs and redraws thermal chart", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/data-visualiser.html");
    await page.locator("#t-thermal").click();
    if (await page.locator("#p-thermal").evaluate(e => getComputedStyle(e).display) === "none") throw new Error("Thermal panel remains hidden");
    await page.locator("#thermalMode").selectOption("outlier");
    if (!(await page.locator("#thermalSummary").innerText()).includes("departs")) throw new Error("Thermal scenario summary did not update");
    if (await page.locator("#thermalChart path").count() !== 3) throw new Error("Expected three plotted thermal traces");
  });
  await check("Data visualiser updates battery and charging scenarios", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/data-visualiser.html");
    await page.locator("#batteryMode").selectOption("diverging");
    const spread = await page.locator("#spreadMetric").innerText();
    if (!spread.includes("0.12")) throw new Error("Unexpected final cell-group spread: " + spread);
    await page.locator("#t-charge").click();
    await page.locator("#chargeMode").selectOption("evse");
    if (!(await page.locator("#chargeSummary").innerText()).includes("external EVSE")) throw new Error("EVSE scenario did not update");
  });
  await check("Case lab handles incorrect feedback, scoring and reset", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/case-lab.html");
    await page.locator('[data-choice="0"]').click();
    if (!(await page.locator("#feedback").innerText()).includes("Review the evidence")) throw new Error("Incorrect-answer feedback did not render");
    await page.locator("#next").click();
    for (let i=1;i<4;i++) {
      await page.locator('[data-choice="1"]').click();
      await page.locator("#next").click();
    }
    if (!(await page.locator("body").innerText()).includes("Your result: 3 / 4")) throw new Error("Expected 3/4 score after one incorrect answer");
    await page.locator("#again").click();
    if (!(await page.locator("body").innerText()).includes("SCENARIO 1 OF 4")) throw new Error("Case lab did not reset");
  });
  await check("Mobile and desktop viewports do not overflow horizontally", async () => {
    for (const width of [320,375,390,768,1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
      if (overflow) throw new Error("Horizontal overflow at " + width + "px");
    }
  });
  if (consoleErrors.length) failures.push("Browser console errors: " + consoleErrors.join(" | "));
  console.log(JSON.stringify({ browser:"Chromium headless", consoleErrors, failures }, null, 2));
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
if (failures.length) process.exit(1);
