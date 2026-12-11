# EV Diagnostics — Publication Readiness Gate

**Status: NOT READY FOR PUBLICATION**  
**Branch:** `ev-diagnostics-foundation`  
**Scope:** BEV learning modules, interactive HTML exercises, source register and illustrative assets.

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
- Five attributed real component photographs: traction battery pack, open electric motor/drive assembly, integrated electric axle drive, reduction gear and charging inlet.
- Image credits and reuse register recording creator, source, licence and caption scope.
- Automated static QA and Chromium browser QA scripts with branch-specific GitHub Actions workflow.

## QA results — passed

### Static validation

The static validation workflow has passed on the current development branch. It checks required module assets, local links, duplicate HTML IDs, inline JavaScript syntax and responsive viewport metadata.

### Chromium browser execution

The latest completed run, GitHub Actions run **48884260146**, completed successfully. Its browser job exercised the actual local HTML pages in headless Chromium.

| Test | Result |
|---|---|
| Overview and all 15 modules | PASS |
| Five real component photographs load and have alt text | PASS |
| Charging symptom pathway selection | PASS |
| Thermal visualiser scenario and chart traces | PASS |
| Battery and charging visualiser scenarios | PASS |
| Case-lab incorrect-answer feedback, score and reset | PASS |
| Responsive layout at 320, 375, 390, 768 and 1,280 px | PASS |
| Browser console errors | 0 |
| Recorded failures | 0 |

The same seven browser checks passed in run **48884212873**. The browser checks verify functionality in Chromium on the hosted Linux runner; they do not establish full compatibility on physical iPhone Safari, Android Chrome, Firefox or assistive technologies.

### Image verification

- All five remote image URLs loaded during the Chromium test.
- Each image has non-empty alternative text.
- Wikimedia Commons file pages were checked on 11 December 2026 for the stated creator, subject description and licence.
- The motor/gearbox image is described as an assembly, not as a standalone inverter.
- The integrated e-axle photograph is described as an integrated motor/inverter/reducer assembly.
- The reduction-gear image is explicitly identified as a two-speed unit photographed for a Daihatsu Mira EV, not a universal BEV gearbox.
- The image register has been deduplicated and records CC BY-SA obligations and the CC0 dedication.

## Remaining publication blockers

### P0 — Controlled rendered preview

GitHub `blob` links display source code; they are not a rendered customer preview. Deploy the HTML to a controlled staging URL with a distinct preview path, or package a tested standalone HTML build. Confirm that users see the interactive page rather than HTML source.

**Acceptance:** rendered preview opens and functions on physical iPhone Safari, Android Chrome and desktop browsers. No production-site deployment or Payhip change is included in this gate.

### P0 — Technical and safety review

- Verify high-voltage safety statements against current HSE guidance and applicable UK competence standards.
- Confirm standards titles, editions, URLs, scope and jurisdiction.
- Independently verify key engineering claims against authoritative OEM, standards-body or regulator sources.
- Ensure no generic HV isolation, live-probing, pack-opening, bypass or repair instructions are presented as safe procedures.
- Confirm synthetic datasets are labelled and cannot be mistaken for real vehicle/OEM data.
- Preserve the distinction between observation, measurement, inference and confirmed cause.
- Review the distinction between general BEV architecture and vehicle-specific implementation.

### P1 — Accessibility and presentation review

- Test keyboard-only navigation and visible focus.
- Check screen-reader names and meaningful heading hierarchy.
- Check colour contrast and touch-target dimensions.
- Confirm all images remain correctly labelled when displayed in the final PDF and offline package.
- Review source presentation for readable tabs/cards and avoid long, visually cluttered raw URLs.
- Revisit the original architecture diagram at full mobile size to ensure no overlapping labels or arrows remain in the final export.

### P1 — Offline package and final PDF

- Build the final illustrated PDF only after technical, safety, source and editorial reviews are complete.
- Preserve image attribution and licence links in the PDF and offline package.
- Provide a coherent downloadable/offline format if included in the product promise.
- Validate all links, images, page breaks, diagrams and font rendering in the final PDF.
- Validate the final ZIP integrity and contents.
- Prepare accurate product description and limitations.

## Known technical corrections

- **Data visualiser:** corrected the final cell-group spread metric, which previously used the last three entries of one concatenated array rather than the final value from each of the three groups.
- **Preview URL:** GitHub file view is source-code view; do not present it as a live interactive preview.
- **Browser QA:** the Playwright suite now checks the rendered component photographs, actual scenario interactions, learner feedback/scoring/reset and horizontal overflow at five viewport widths.

## Release evidence required

1. QA run date, environment, browser/device versions and commit SHA.
2. Screenshots or recordings of actual rendered desktop/mobile pages.
3. Test results with any failed cases and corrective commits.
4. Technical/safety review record and verified source register.
5. Final PDF visual review and customer-package integrity check.
6. Explicit release approval.

**No publication, main-branch merge, live-site deployment or Payhip change until these release gates are satisfied.**
