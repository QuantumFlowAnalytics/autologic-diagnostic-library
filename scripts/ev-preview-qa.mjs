import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = "ev-diagnostics";
const pages = ["index.html", "case-lab.html", "pathway-explorer.html", "data-visualiser.html"];
const required = [
  "00_MASTER_CONTENTS_AND_LEARNING_ROUTE.md", "SOURCE_REGISTER.md", "PUBLICATION_READINESS.md", "IMAGE_CREDITS.md",
  "01_BEV_ARCHITECTURE.md", "02_COMPONENT_IDENTIFICATION.md", "03_DIAGNOSTIC_EQUIPMENT_AND_DATA.md",
  "04_HV_BATTERY_AND_BMS_DIAGNOSTICS.md", "05_CHARGING_SYSTEMS_AND_DIAGNOSTICS.md",
  "06_INVERTER_MOTOR_DRIVETRAIN_DIAGNOSTICS.md", "07_THERMAL_MANAGEMENT_DIAGNOSTICS.md",
  "08_VEHICLE_NETWORKS_AND_DIAGNOSTIC_COMMUNICATIONS.md", "09_DIAGNOSTIC_CASE_STUDIES.md",
  "10_SYMPTOM_LED_DIAGNOSTIC_PATHWAYS.md", "11_DIAGNOSTIC_EVIDENCE_AND_REPORTING.md",
  "12_LOW_VOLTAGE_AND_DC_DC_DIAGNOSTICS.md", "13_THERMAL_MANAGEMENT_DIAGNOSTICS.md",
  "14_UK_EV_SAFETY_AND_COMPETENCE_FRAMEWORK.md", "15_DIAGNOSTIC_TOOL_CAPABILITY_AND_COVERAGE.md",
  "WORKSHEET_DIAGNOSTIC_EVIDENCE.md", "assets/bev-component-identification.svg",
  "assets/bev-front-compartment-installed.svg", "assets/bev-thermal-management-circuits.svg",
  "assets/bev-battery-monitoring-distribution.svg", "assets/bev-traction-drivetrain-powerflow.svg",
  "assets/bev-ac-dc-charging-paths.svg", "assets/thermal-management-concept.svg"
];
const failures = [];
const report = [];
const exists = p => fs.existsSync(path.join(root, p));
for (const p of required) if (!exists(p)) failures.push("Missing required asset: " + p);
for (const page of pages) {
  const full = path.join(root, page);
  if (!fs.existsSync(full)) { failures.push("Missing HTML page: " + page); continue; }
  const html = fs.readFileSync(full, "utf8");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length) failures.push(page + ": duplicate IDs: " + [...new Set(duplicates)].join(", "));
  const links = [...html.matchAll(/(?:href|src)=["']([^"']+)["']/g)].map(m => m[1])
    .filter(v => !/^(https?:|#|data:|mailto:|tel:)/i.test(v));
  for (const link of links) {
    const target = link.split("#")[0];
    if (target && !fs.existsSync(path.join(root, target))) failures.push(page + ": broken local link: " + link);
  }
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
  for (let i = 0; i < scripts.length; i++) {
    try { new vm.Script(scripts[i], { filename: page + " inline script " + (i + 1) }); }
    catch (e) { failures.push(page + ": JavaScript syntax error: " + e.message); }
  }
  if (!html.includes("viewport")) failures.push(page + ": missing responsive viewport metadata");
  report.push({ page, localLinks: links.length, inlineScripts: scripts.length, duplicateIds: [...new Set(duplicates)] });
}
// Image relevance and provenance gate: all learning images must be local,
 // have descriptive alternative text, and be recorded in the image register.
const imageRegister = fs.readFileSync(path.join(root, "IMAGE_CREDITS.md"), "utf8");
const markdownFiles = fs.readdirSync(root).filter(name => name.endsWith(".md"));
const imageAudit = [];
for (const file of markdownFiles) {
  const content = fs.readFileSync(path.join(root, file), "utf8");
  for (const match of content.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    const alt = match[1].trim();
    const target = match[2].trim();
    if (!alt) failures.push(file + ": image missing descriptive alt text: " + target);
    if (/^https?:/i.test(target)) failures.push(file + ": remote image prohibited in the learning PDF: " + target);
    if (!exists(target)) failures.push(file + ": missing local image asset: " + target);
    if (!imageRegister.includes(target)) failures.push(file + ": image absent from IMAGE_CREDITS.md: " + target);
    imageAudit.push({ file, target, hasAlt: Boolean(alt), registered: imageRegister.includes(target) });
  }
}
// Apply the same local-asset and caption discipline to the interactive preview.
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    const src = (tag.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || "";
    const alt = (tag.match(/\balt=["']([^"']*)["']/i) || [])[1] || "";
    if (!alt.trim()) failures.push(page + ": image missing descriptive alt text: " + src);
    if (/^https?:/i.test(src)) failures.push(page + ": remote image prohibited in the learning preview: " + src);
    if (src && !/^(data:|#)/i.test(src) && !fs.existsSync(path.join(root, src))) failures.push(page + ": missing local image asset: " + src);
    if (src && !imageRegister.includes(src)) failures.push(page + ": image absent from IMAGE_CREDITS.md: " + src);
  }
}
for (const asset of required.filter(p => p.endsWith(".svg"))) {
  const svg = fs.readFileSync(path.join(root, asset), "utf8");
  if (!/<title[ >]/i.test(svg) || !/<desc[ >]/i.test(svg)) failures.push(asset + ": SVG must contain accessible title and description");
}
const cases = fs.readFileSync(path.join(root, "09_DIAGNOSTIC_CASE_STUDIES.md"), "utf8");
const caseCount = (cases.match(/^## Case [1-6] —/gm) || []).length;
if (caseCount !== 6) failures.push("Expected exactly six numbered synthetic case studies; found " + caseCount);
const boundaryCount = (cases.match(/^### Exercise boundary and evidence requirements$/gm) || []).length;
if (boundaryCount !== 6) failures.push("Every case must have an exercise-boundary block; found " + boundaryCount);
for (const field of ["**Learning objective:**", "**Evidence supplied:**", "**Evidence limitations:**", "**Required source:**", "**Competence boundary:**", "**Stop/escalate condition:**"]) {
  const fieldCount = cases.split(field).length - 1;
  if (fieldCount !== 6) failures.push("Expected six case-study fields for " + field + "; found " + fieldCount);
}
const caseLab = fs.readFileSync(path.join(root, "case-lab.html"), "utf8");
const interactiveCaseCount = (caseLab.match(/\{title:"Case [1-6]/g) || []).length;
if (interactiveCaseCount !== 6) failures.push("Interactive case lab must contain six scenarios; found " + interactiveCaseCount);
for (const label of ["Learning objective:", "Evidence supplied:", "Evidence limitations:", "Required source:", "Competence boundary:", "Stop / escalate:"]) {
  if (!caseLab.includes(label)) failures.push("Interactive case lab is missing displayed field: " + label);
}
if (!cases.includes("All six cases are deliberately synthetic")) failures.push("Case-study source/data integrity statement missing");
const safety = fs.readFileSync(path.join(root, "14_UK_EV_SAFETY_AND_COMPETENCE_FRAMEWORK.md"), "utf8");
const sourceRegister = fs.readFileSync(path.join(root, "SOURCE_REGISTER.md"), "utf8");
// Source traceability gate: local source identifiers must be unique within each module,
// and master-register identifiers must be unique across the consolidated register.
const moduleFilePattern = /^\d{2}_.*\.md$/;
const sourceLinePattern = /^\s*-\s*\*\*([A-Z][A-Z0-9-]*\d+[a-z]?)\s+—/;
for (const [sample, expected] of [["- **S1 — Example**", "S1"], ["- **UK-01 — Example**", "UK-01"], ["- **STD-02a — Example**", "STD-02a"], ["- **RES-05 — Example**", "RES-05"]]) {
  if (sample.match(sourceLinePattern)?.[1] !== expected) failures.push("Source-line identifier parser regression: " + expected);
}
const moduleFiles = fs.readdirSync(root).filter(name => moduleFilePattern.test(name));
for (const file of moduleFiles) {
  const content = fs.readFileSync(path.join(root, file), "utf8");
  const sourceIds = [...content.matchAll(new RegExp(sourceLinePattern.source, "gm"))].map(m => m[1]);
  const duplicates = sourceIds.filter((id, i) => sourceIds.indexOf(id) !== i);
  if (duplicates.length) failures.push(file + ": duplicate source identifiers: " + [...new Set(duplicates)].join(", "));
}
const masterIdPattern = /^\|\s*([A-Z]{2,4}-\d+[a-z]?)\s*\|/;
for (const [sample, expected] of [["| UK-01 |", "UK-01"], ["| STD-06 |", "STD-06"], ["| STD-02a |", "STD-02a"], ["| RES-05 |", "RES-05"]]) {
  if (sample.match(masterIdPattern)?.[1] !== expected) failures.push("Master-register identifier parser regression: " + expected);
}
const masterIds = [...sourceRegister.matchAll(new RegExp(masterIdPattern.source, "gm"))].map(m => m[1]);
if (!masterIds.length) failures.push("SOURCE_REGISTER.md: no master identifiers were parsed");
const duplicateMasterIds = masterIds.filter((id, i) => masterIds.indexOf(id) !== i);
if (duplicateMasterIds.length) failures.push("SOURCE_REGISTER.md: duplicate master identifiers: " + [...new Set(duplicateMasterIds)].join(", "));
for (const source of ["ISO 11898-1:2024", "ITU-T Recommendation X.1381", "RES-04", "RES-05"]) {
  if (!sourceRegister.includes(source)) failures.push("SOURCE_REGISTER.md: required verified source missing: " + source);
}
if (!safety.includes("IMIEV02a") || !safety.includes("IMIEV02b")) failures.push("Safety framework must distinguish IMIEV02a and IMIEV02b");
if (!safety.includes("HSE guidance highlights additional hazards") || !safety.includes("[S7]")) failures.push("HSE paragraph must cite S7 after separate IMIEV02a/02b entries");
if (!sourceRegister.includes("IMIEV02a") || !sourceRegister.includes("IMIEV02b")) failures.push("Source register must list both IMIEV02a and IMIEV02b");
const master = fs.readFileSync(path.join(root, "00_MASTER_CONTENTS_AND_LEARNING_ROUTE.md"), "utf8");
if (!master.includes("Thermal architecture and data interpretation")) failures.push("Master contents does not distinguish Module 13 from Module 07");
const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const p of ["00_MASTER_CONTENTS_AND_LEARNING_ROUTE.md", "SOURCE_REGISTER.md", "PUBLICATION_READINESS.md", "11_DIAGNOSTIC_EVIDENCE_AND_REPORTING.md", "WORKSHEET_DIAGNOSTIC_EVIDENCE.md"]) {
  if (!index.includes(p)) failures.push("Overview navigation does not link to " + p);
}
for (const p of ["09_DIAGNOSTIC_CASE_STUDIES.md", "data-visualiser.html"]) {
  const c = fs.readFileSync(path.join(root, p), "utf8").toLowerCase();
  if (!c.includes("synthetic")) failures.push(p + ": missing synthetic-data warning");
}
console.log(JSON.stringify({ checkedAt: new Date().toISOString(), pages: report, requiredAssets: required.length, imageAudit, failures }, null, 2));
if (failures.length) process.exit(1);
