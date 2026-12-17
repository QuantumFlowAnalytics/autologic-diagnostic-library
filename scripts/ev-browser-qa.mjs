import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const mime = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".md": "text/markdown; charset=utf-8" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const relative = pathname === "/" ? "/ev-diagnostics/index.html" : pathname;
  const file = path.resolve(root, "." + relative);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end("Not found"); return; }
  res.writeHead(200, { "content-type": mime[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const failures = [], errors = [];
page.on("pageerror", e => errors.push(e.message));
page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
async function check(name, fn) { try { await fn(); console.log("PASS " + name); } catch (e) { failures.push(name + ": " + e.message); console.log("FAIL " + name + ": " + e.message); } }
try {
  await check("Overview and all 15 modules", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
    const body = await page.locator("body").innerText();
    for (const n of Array.from({length:15}, (_,i)=>String(i+1).padStart(2,"0"))) if (!body.includes(n + " ·")) throw new Error("Missing module " + n);
  });
  await check("Vehicle-context component illustrations load with alt text", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html"); await page.locator("#t-components").click();
    const imgs=page.locator("#p-components img"), count=await imgs.count();
    if(count<3) throw new Error("Expected the three relevant vehicle-context illustrations; found "+count);
    for(let i=0;i<count;i++) await imgs.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    const states=await imgs.evaluateAll(ns=>ns.map(x=>({src:x.currentSrc,w:x.naturalWidth,h:x.naturalHeight,alt:x.alt})));
    const broken=states.filter(x=>!x.w||!x.h||!x.alt);
    if(broken.length) throw new Error("Image load/alt failure: "+JSON.stringify(broken));
  });
  await check("Charging symptom pathway", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/pathway-explorer.html");
    await page.locator('button[data-id="charge"]').click();
    if(!(await page.locator("#result").innerText()).includes("Charging concern")) throw new Error("Charging result missing");
    if(await page.locator('button[data-id="charge"]').getAttribute("aria-pressed")!=="true") throw new Error("Selected state missing");
  });
  await check("Thermal visualiser scenario", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/data-visualiser.html"); await page.locator("#t-thermal").click();
    if(await page.locator("#p-thermal").evaluate(e=>getComputedStyle(e).display)==="none") throw new Error("Thermal panel hidden");
    await page.locator("#thermalMode").selectOption("outlier");
    if(!(await page.locator("#thermalSummary").innerText()).includes("departs")) throw new Error("Thermal summary not updated");
    if(await page.locator("#thermalChart path").count()!==3) throw new Error("Expected three traces");
  });
  await check("Battery and charging visualiser scenarios", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/data-visualiser.html");
    await page.locator("#batteryMode").selectOption("diverging");
    if(!(await page.locator("#spreadMetric").innerText()).includes("0.12")) throw new Error("Cell spread not updated");
    await page.locator("#t-charge").click(); await page.locator("#chargeMode").selectOption("evse");
    if(!(await page.locator("#chargeSummary").innerText()).includes("external EVSE")) throw new Error("EVSE scenario missing");
  });
  await check("Six-case lab evidence boundaries, feedback, score and reset", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/case-lab.html");
    if(!(await page.locator("body").innerText()).includes("SCENARIO 1 OF 6")) throw new Error("Expected six scenarios");
    const answers=[0,1,1,1,2,1];
    for(let i=0;i<answers.length;i++){
      const boundary=await page.locator("#case .warning").innerText();
      for(const label of ["Learning objective:","Evidence supplied:","Evidence limitations:","Required source:","Competence boundary:","Stop / escalate:"]) if(!boundary.includes(label)) throw new Error("Scenario "+(i+1)+" missing "+label);
      if(i===0 && !(await page.locator("#case").innerText()).includes("Case 1")) throw new Error("Case 1 did not render");
      if(i===4 && !(await page.locator("#case").innerText()).includes("Case 5")) throw new Error("Case 5 did not render");
      if(i===5 && !(await page.locator("#case").innerText()).includes("Case 6")) throw new Error("Case 6 did not render");
      await page.locator('[data-choice="'+answers[i]+'"]').click();
      if(i===0 && !(await page.locator("#feedback").innerText()).includes("Review the evidence")) throw new Error("Incorrect-answer feedback missing");
      if(i<answers.length-1) await page.locator("#next").click();
    }
    await page.locator("#next").click();
    if(!(await page.locator("body").innerText()).includes("Your result: 5 / 6")) throw new Error("Expected 5/6 score");
    await page.locator("#again").click();
    if(!(await page.locator("body").innerText()).includes("SCENARIO 1 OF 6")) throw new Error("Reset failed");
  });
  await check("Accessible tab keyboard navigation and focus", async () => {
    await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
    const tabs=page.locator('[role="tab"]');
    if(await tabs.count()!==5) throw new Error("Expected five section tabs");
    const selected=page.locator('[role="tab"][aria-selected="true"]');
    if(await selected.getAttribute("tabindex")!=="0") throw new Error("Selected tab must be in tab order");
    if(await page.locator('[role="tab"][aria-selected="false"][tabindex="0"]').count()!==0) throw new Error("Inactive tabs must not be in sequential tab order");
    await selected.focus(); await page.keyboard.press("ArrowRight");
    if(await page.locator("#t-architecture").getAttribute("aria-selected")!=="true") throw new Error("ArrowRight did not select next tab");
    if(await page.evaluate(()=>document.activeElement.id)!=="t-architecture") throw new Error("ArrowRight did not move focus");
    await page.keyboard.press("End");
    if(await page.evaluate(()=>document.activeElement.id)!=="t-sources") throw new Error("End did not move focus to last tab");
    await page.keyboard.press("Home");
    if(await page.evaluate(()=>document.activeElement.id)!=="t-overview") throw new Error("Home did not move focus to first tab");
  });
  await check("Responsive layout at 320, 375, 390, 768 and 1280 px", async () => {
    for(const width of [320,375,390,768,1280]){
      await page.setViewportSize({width,height:844}); await page.goto("http://127.0.0.1:4173/ev-diagnostics/index.html");
      if(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1)) throw new Error("Horizontal overflow at "+width+"px");
    }
  });
  if(errors.length) failures.push("Browser console errors: "+errors.join(" | "));
  console.log(JSON.stringify({browser:"Chromium headless",checks:8,consoleErrors:errors,failures},null,2));
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
if(failures.length) process.exit(1);
