# AutoLogic Academy — Next-Level Development Foundation

**Status:** Development baseline; not a production release  
**Created:** 17 December 2026  
**Budget constraint:** £0 additional expenditure  
**Governing principle:** STOP GUESSING. START DIAGNOSING.

## 1. Purpose

Develop the existing AutoLogic Academy into an integrated, evidence-led automotive diagnostic education and technical reference platform. This work extends the existing website, diagnostic application, guides, learning resources and commercial products. It does not replace them or authorise a production deployment.

## 2. Verified existing foundation

The repository's current `main` branch contains:

- A public website with homepage, About, Car Help, Code Reader, Diagnostic Assistant, EV Diagnostics, Guides, Learning Centre, Technical Procedures, Virtual Workshop and Winter Diagnostic Challenge pages.
- A browser-based generic OBD-II reference application. The repository README records 9,533 records and 9,533 unique code entries.
- The Complete Automotive Diagnostic Toolkit distribution archive and customer quick-start/product-listing documentation.
- A deployment workflow triggered by pushes to `main`; development branches do not trigger the normal Pages deployment.
- Automated website and analytics-consent smoke tests.

The live site navigation already exposes Code Reader, EV Diagnostics, Learning Centre, Technical Procedures, Guides, Toolkit and Workshop. The next-level work must connect and improve these existing assets rather than create duplicate destinations.

## 3. Existing development that must not be abandoned

### BEV diagnostics draft — pull request #8

Open draft PR: `ev-diagnostics-foundation` → `main`.

The draft contains a substantial 15-topic BEV diagnostic programme, interactive pathway explorer, case lab, data visualiser, original SVG vehicle/system illustrations, source register, technical foundation, diagnostic worksheet and PDF build process. Its PR records successful automated checks and a 99-page PDF build.

It is **not approved for publication**. Its own release boundary requires independent engineering review, UK high-voltage safety review, physical-device/accessibility checks and final editorial approval. Do not merge, deploy, replace the live EV page or publish the PDF until those gates are satisfied.

### Other open development item

PR #1 documents the protected MVP deployment process. Review its purpose and current relevance before closing or changing it. Do not close it merely to tidy the repository.

## 4. Target Academy architecture

The following is the target information architecture. Existing URLs should be retained wherever practical.

1. **Free Diagnostic Centre** — Code Reader, Diagnostic Assistant, Car Help, symptom-led routes, free guides and interactive diagnostic exercises.
2. **Automotive Learning Centre** — structured learning routes from foundational electrical principles through diagnostic strategy, measurement, networks and advanced systems.
3. **Technical Reference Library** — generic DTC reference, test principles, technical procedures, evidence interpretation, source-backed definitions and vehicle/application limitations.
4. **EV and Hybrid Academy** — BEV architecture, HV safety and competence boundaries, battery/BMS, charging, inverter/e-drive, thermal management, LV/DC-DC, networks, tool coverage and case-based diagnosis. Hybrid-specific content must be separately researched and labelled; BEV material must not be presented as covering all hybrids.
5. **Professional Resources** — existing toolkit and course materials, diagnostic reporting, worksheets and advanced case studies.
6. **Connected learning journey** — route users from a real symptom or question to relevant free learning, a suitable reference/tool, a verified next diagnostic step and only then an optional relevant paid resource.

## 5. Technical and educational quality standard

Every diagnostic teaching resource should make clear:

- Vehicle/application context and the limits of generic information.
- Customer complaint, operating conditions and available evidence.
- Relevant system operation before discussing failure.
- Safety conditions and competence boundaries before practical tests.
- Test objective, equipment, connection/measurement method and expected interpretation.
- The difference between a measured fact, a hypothesis and a confirmed fault.
- Alternative causes and the next discriminating test.
- Verification after repair and evidence/reporting requirements.
- Source references, publication/review date and known limitations.

A DTC is evidence of a monitored condition, not proof that the named component has failed. Generic OBD-II descriptions must not be presented as manufacturer-specific procedures. HV work must not be encouraged outside the person's training, authorisation, equipment and applicable safe system of work.

## 6. Development sequence

### Stage A — Protect and reconcile the current estate
- Map live URLs to repository files and deployment destinations.
- Reconcile the website sitemap, deployed pages and navigation.
- Identify duplicate, orphaned, incomplete or misleading routes.
- Record all open PRs and active branches; preserve unfinished work.
- Check live pricing, Payhip links and promotional claims before changing any commercial copy.
- Keep the Code Reader, 9,533-record reference dataset and current customer downloads intact.

### Stage B — Complete the EV/BEV work safely
- Audit all 15 modules, case studies, data visualisers and source references.
- Independently verify technical statements against authoritative sources.
- Complete UK HV safety/competence review and accessibility/device checks.
- Correct issues, rerun automated checks and prepare a reviewable release candidate.
- Keep publication blocked until the required reviews and owner approval are complete.

### Stage C — Connect the free diagnostic learning system
- Build clear routes between Car Help, Diagnostic Assistant, Code Reader, guides, Learning Centre and Virtual Workshop.
- Ensure each route gives the learner a useful next step without implying that a code lookup is a diagnosis.
- Expand practical cases around electrical supply, starting/charging, parasitic drain, misfire, sensor/circuit faults and network diagnosis only where evidence and references support the material.

### Stage D — Establish a consistent technical reference standard
- Apply a common article/case-study structure.
- Add source registers and review metadata.
- Distinguish generic, manufacturer-specific and vehicle-specific information.
- Add accessible diagrams and data examples only when they clarify the engineering.

### Stage E — Improve measurement and commercial integrity
- Verify analytics events against real user journeys and consent behaviour.
- Reconcile GA4 purchase events with actual Payhip transactions before reporting sales.
- Measure useful engagement and completed learning actions, not just raw page views.
- Check all prices, discount codes and product descriptions against the live checkout.
- Keep free education genuinely useful; do not add artificial urgency, unsupported claims or misleading conversion language.

## 7. Acceptance gates

No change is complete until the applicable checks pass:

- Existing page and application functionality preserved.
- No broken internal links, sitemap entries or canonical URLs.
- Mobile and desktop layout checked; keyboard and screen-reader accessibility considered.
- HTML/JavaScript and browser smoke tests pass.
- Privacy, consent and analytics behaviour checked.
- Technical claims and safety content reviewed against cited sources.
- Customer-facing prices and product links checked against live destinations.
- Production deployment occurs only from the approved `main` workflow and only after explicit release approval.

## 8. Change-control rules

- Work on isolated development branches.
- Do not force-push, delete branches, merge PRs, change Payhip, alter live assets or deploy production without explicit approval.
- Do not overwrite or rename the application archive or customer product files without checksum/content comparison and a rollback plan.
- Preserve current artwork unless a verified defect or approved improvement justifies a change.
- No paid services, advertising, subscriptions or purchases.
- Report completed work separately from proposed work and blocked work.

## 9. First implementation priorities

1. Reconcile current production URLs and deployment outputs with the repository.
2. Audit the BEV draft's technical sources and publication-readiness checklist.
3. Review existing learning and diagnostic routes for gaps, duplication and broken journeys.
4. Select the highest-value free diagnostic learning improvement based on real user questions and evidence.
5. Validate analytics and commercial events against independent transaction records.

**This document is a controlled development baseline, not a claim that the target platform is already complete.**
