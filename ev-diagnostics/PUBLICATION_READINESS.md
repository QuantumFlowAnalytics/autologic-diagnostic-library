# EV Diagnostics — Publication Readiness Gate

**Status: NOT READY FOR PUBLICATION**  
**Branch:** `ev-diagnostics-foundation`  
**Scope:** BEV learning modules, interactive HTML exercises and source register.

## Verified development assets

- Technical foundation and BEV architecture module.
- Battery/BMS, charging, inverter/motor, thermal and vehicle-network modules.
- Synthetic diagnostic case studies and learner assessment.
- Symptom-led pathway module and interactive explorer.
- Interactive case lab.
- Interactive battery, thermal and charging data visualiser.
- Low-voltage supply and DC–DC converter diagnostic module.
- Thermal-management diagnostic module and conceptual system diagram.
- UK EV safety and competence framework covering IMIEV01, IMIEV04, IMIEV05, IMIEV10 and IMIEV02b.
- Diagnostic-tool capability and vehicle/ECU coverage assessment module.
- Diagnostic evidence and technical reporting module.
- Master contents and learning route.
- Consolidated technical source register.
- Printable BEV diagnostic evidence worksheet.
- Attributed real component photographs: traction battery pack, open electric motor/drive assembly, integrated electric axle drive, reduction gear and charging inlet.
- Image credits and reuse register recording creator, source, licence and caption scope.
- Automated static QA script and branch-specific GitHub Actions workflow.
- Main EV preview HTML with navigation links.

## Critical publication blockers

### P0 — Real rendered preview

GitHub `blob` links display source code. They are **not** a rendered customer preview. Before release, deploy the HTML to a controlled staging URL with a distinct preview path, or package a tested standalone HTML build. Verify that a user opening the link sees the interactive page, not HTML source.

**Acceptance:** rendered page opens directly on iPhone Safari, Android Chrome and desktop Chrome/Firefox; navigation and all exercises function.

### P0 — Functional and mobile browser QA

The prior checks verified file content, links and static markers only. They did **not** constitute execution testing. Run and record:
- JavaScript syntax and runtime console-error checks.
- Each tab and scenario selection.
- Chart redraws and metric calculations, including final cell-group spread.
- All case-lab answer paths, scoring and reset.
- All six symptom selections.
- Mobile layout at 320, 375, 390, 768 and desktop widths.
- Keyboard focus and screen-reader names.
- Links, image loading, contrast and touch targets.
- No unintended remote script or tracker dependencies.

### P0 — Safety and technical review

- Verify every high-voltage safety statement against HSE and applicable UK competence standards.
- Confirm all standards titles, editions, URLs, scope and regulatory jurisdiction.
- Independently verify key engineering claims against authoritative OEM/standards sources.
- Ensure no generic HV isolation, live-probing, pack-opening, bypass or repair instructions are presented as safe procedures.
- Confirm every synthetic dataset is labelled and cannot be mistaken for real vehicle or OEM data.
- Confirm the distinction between diagnostic observations, inferences and confirmed causes.

### P1 — Illustration and source presentation

- Replace any unreadable or overlapping diagram with a responsive, legible visual.
- Provide properly identified real component photographs where licensed and available.
- Distinguish representative images from exact OEM components.
- Organise source references into readable tabs/cards rather than long raw URLs.
- Record creator, licence, attribution and source retrieval date for external images.
- Verify image accessibility and licence requirements.

### P1 — Product integration

- Review learning sequence, naming and navigation.
- Build the final illustrated PDF only after technical, safety, source and editorial reviews are complete.
- Provide a coherent downloadable/offline format if part of the product promise.
- Validate all links in the final ZIP/build.
- Prepare accurate product description and limitations.
- Preserve the existing OBD-II toolkit and Payhip listings unless separately authorised.

## Known corrections

- **Data visualiser:** fixed final cell-group spread metric, which previously used the last three entries of one concatenated array rather than the final value from each of the three groups. Re-read the updated GitHub file to verify the corrected expression.
- **Preview URL:** GitHub file view is source-code view; do not present it as a live interactive preview.

## Release evidence required

1. QA run date, environment, browser/device versions and commit SHA.
2. Screenshots or recordings of actual rendered desktop/mobile pages.
3. Test results with any failed cases and corrective commits.
4. Safety/technical review sign-off and source register.
5. Final customer-package integrity check.
6. Explicit release approval.

**No publication, main-branch merge, live-site deployment or Payhip change until these gates pass.**


## Additional development record — 11 December 2026

- Added Module 12: Low-voltage supply and DC–DC converter diagnosis.
- Linked Module 12 from the overview page.
- Re-checked the data visualiser's final cell-group spread calculation: it now compares the final value from each of the three traces, rather than taking the final three values from a concatenated array.
- Re-fetched the new module, overview, data visualiser and this gate from the development branch. No TODO/TBD/FIXME markers were found in those checked files.
- These checks are repository-content checks only. They do not constitute execution in Safari, Chrome or Firefox.
- The PDF remains deliberately deferred until the content and rendered interface pass the publication gates above.


## Additional development record — 11 December 2026 (continued)

- Added Module 13: BEV thermal-management systems and diagnostic reasoning.
- Added an original conceptual SVG showing battery, power-electronics, motor, coolant, heat-exchanger, refrigerant and cabin thermal relationships.
- Added a prominent diagram limitation: it is not an OEM plumbing or service schematic.
- Linked Module 13 from the EV overview.
- Re-fetched Module 13, the SVG and overview from GitHub. The module link and SVG title/description are present; no TODO/TBD/FIXME markers were found in those checked files.
- Research basis includes HSE vehicle and refrigerant safety guidance, NREL/SAE thermal-management research and US DOE integrated-loop examples. Research examples are explicitly not presented as universal vehicle layouts.
- No browser execution, physical vehicle test, OEM-specific procedure validation or independent safety sign-off is claimed.


## Additional development record — 11 December 2026 (safety framework)

- Added Module 14: UK EV safety, competence and diagnostic-work boundaries.
- The module distinguishes non-HV operations (IMIEV01), HV isolation/re-energisation (IMIEV04), powertrain/ancillary diagnosis excluding the HV battery (IMIEV05), HV battery diagnosis (IMIEV10) and unstable HV system management (IMIEV02b).
- Checked the listed standards against the UK National Occupational Standards Finder and HSE electric/hybrid vehicle guidance on 11 December 2026.
- The module does not provide generic isolation, live-test, battery-opening or emergency-response instructions.
- Linked Module 14 from the EV overview and fetched the module and overview again from the development branch.
- This source check is not an independent safety sign-off or legal determination of an individual's competence.


## Additional development record — 11 December 2026 (diagnostic equipment)

- Added Module 15: EV diagnostic equipment, tool coverage and capability assessment.
- The module separates vehicle coverage, physical interface, protocol, ECU data definitions, active tests, security authorisation, programming and reporting.
- Added a tool-neutral capability assessment matrix and a diagnostic-session record template.
- Explicitly excludes security bypass, credential extraction and unauthorised programming guidance.
- Linked Module 15 from the overview and re-fetched the module and overview from the development branch.
- This is a generic tool-evaluation framework; it does not certify or rank any diagnostic product.


## Additional development record — 11 December 2026 (programme consolidation)

- Added Module 11: EV diagnostic evidence, measurement integrity and technical reporting.
- Corrected the overview navigation so the numbered Module 11 is not confused with the separate interactive data visualiser.
- Added the master contents and learning route covering Modules 01–15 and interactive resources.
- Added a consolidated technical source register separating UK guidance/NOS, international standards, research and vehicle/tool-specific evidence requirements.
- Linked master contents, source register and publication gate from the main EV overview.
- Re-fetched the new module, master contents, source register and overview from the development branch.
- The source register explicitly distinguishes UK guidance from US research, generic standards from OEM-specific procedures, and verified source metadata from a full technical audit.


## Additional development record — 11 December 2026 (QA automation)

- Added a Node.js static QA script at `scripts/ev-preview-qa.mjs`.
- Added branch-scoped GitHub Actions workflow `.github/workflows/ev-preview-qa.yml` to validate required assets, local HTML links, duplicate HTML IDs, inline JavaScript syntax, responsive viewport metadata, and synthetic-data warnings.
- Workflow run 1 was triggered by the workflow commit and was still in progress at the time of this update. Its result must be recorded after completion.
- Static automated checks do not replace real browser execution, assistive-technology testing, device testing, technical review or safety sign-off.
- Added a printable diagnostic evidence worksheet and linked it from Module 11, the master contents and the overview.


- **QA automation correction:** First workflow execution exposed an escaping error in the JavaScript QA script's regular expression. The script has been corrected and committed; a fresh run is required to confirm the correction. The initial failed run is retained as evidence of the defect being caught and addressed.

- **QA automation correction 2:** A second run exposed escaped backticks in the generated script. The script has been rewritten without template-literal interpolation and committed. A new workflow run is required; do not treat previous failed runs as a pass.


## Automated static QA result — PASS

- **Workflow:** EV Preview Static QA, run 1.
- **Run:** https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/runs/48882733912
- **Tested commit:** `a467c0ad516e2af37d46e506667060e92aba19ef`
- **Result:** GitHub Actions job completed successfully.
- **Required assets:** 21 checked and present.
- **HTML pages:** 4 checked — overview, case lab, symptom pathway explorer and data visualiser.
- **Inline JavaScript:** one inline script per page passed Node.js syntax compilation.
- **HTML local links:** 23 overview links checked; no broken local links reported.
- **Duplicate HTML IDs:** none reported.
- **Responsive viewport metadata:** present on all four pages.
- **Synthetic-data warnings:** present in case studies and data visualiser.
- **Failures:** none.

**What this PASS does not establish:** rendered browser behaviour, real iPhone/Android/desktop layout, accessibility with assistive technology, chart correctness in a browser, interactive decision logic, OEM technical validity, safety sign-off, image licensing or final PDF integrity. Those remain separate release gates.


## Browser QA — first Chromium run and correction

- Added Playwright-based Chromium checks for overview navigation, symptom selection, data visualiser tab/scenario updates, case-lab scoring/reset and horizontal overflow at 320, 375, 390 and 768 CSS-pixel widths.
- The first browser run successfully exercised the overview, charging pathway, battery/charging visualiser scenarios, all four case-lab questions and the mobile overflow check, with no browser console errors.
- It flagged one test assertion that expected the word “diverges” while the correct thermal scenario description says “departs”. The assertion was corrected to match the actual user-facing wording.
- A fresh browser run is in progress against commit `9e73e157579b1f29a77edc022999284fc46d0a4e`. The first run remains recorded as failed; the corrected run must pass before this gate can be updated to a browser-QA pass.


## Browser interaction QA result — PASS

- **Workflow:** EV Preview Static and Browser QA.
- **Run:** https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/runs/48883126243
- **Browser run:** https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/runs/48883126281
- **Tested commit:** `2f486676980e71b2f5064b5425fdfe21fc1ae8be`
- **Browser:** Playwright-controlled headless Chromium.
- **Overview:** loaded and all 15 numbered modules were present.
- **Symptom explorer:** charging pathway selection updated the evidence panel and selected state.
- **Data visualiser:** thermal tab and outlier scenario updated; battery divergence and EVSE charging scenarios updated; expected plotted traces were present.
- **Case lab:** four scenarios could be answered, score reached 4/4, and reset returned to scenario 1.
- **Responsive layout:** no horizontal overflow at 320, 375, 390 or 768 CSS-pixel viewport widths.
- **Browser console/page errors:** none.
- **Failures:** none.

This is a targeted automated interaction check in Chromium, not a complete cross-browser, real-device, accessibility or independent engineering validation. iOS Safari, Android Chrome, desktop browsers, assistive technology and final production hosting still require separate validation.


## Component imagery and browser validation

- Added five photographic examples to the Components panel: traction battery pack, open electric motor/drive assembly, integrated motor/inverter/reducer axle, EV reduction gear and vehicle charging inlet.
- Added explicit labels, descriptive alternative text and visible source/licence attribution beside each photograph.
- Added an image-credit register with CC BY-SA 3.0, CC BY-SA 4.0 and CC0 details. The DC–DC converter image search identified one misleadingly titled diagram; it was deliberately not used as a component photograph.
- Chromium browser run `48883728478` passed the component-image loading/alt-text check and all other interactive checks on commit `19b3933159feb007076ff57bc8d17ef3d2c292e4`.
- A later static/browser workflow run exposed a syntax error in the QA script after a diagnostic enhancement. The script has been recreated and static validation passed on the new commit; a clean browser run is still required to validate that final script revision.
- Photographs are representative examples, not exact components or locations for every vehicle. ShareAlike licence obligations and the final commercial publication treatment require review before release.


## Final corrected static and Chromium QA run — PASS

- **Workflow run:** https://github.com/QuantumFlowAnalytics/autologic-diagnostic-library/actions/runs/48884044920
- **Tested commit:** `1d3ee7cc39eb65e16d069f87a03b54109919579c`
- **Static validation:** PASS.
- **Chromium browser interaction validation:** PASS.
- **Checks passed:** overview and 15 module navigation; component photographs load and have alternative text; symptom explorer updates; thermal tab/scenario and chart traces; battery spread and EVSE scenario; incorrect-answer feedback, scoring and case reset; horizontal overflow at 320, 375, 390, 768 and 1280 CSS-pixel widths.
- **Browser console errors:** none reported.
- **Test failures:** none reported.

This is a controlled headless Chromium result. It does not equal testing on physical iPhone Safari, Android Chrome, Firefox, assistive technology or real vehicle hardware. Those checks remain release requirements.
