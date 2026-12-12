# EV Diagnostics — master technical source register

**Project:** AutoLogic Academy BEV Diagnostics  
**Register status:** Consolidated development register — verify all entries again at release.  
**Last checked:** 11 December 2026  
**Important:** A source is only authority for its stated scope. A research paper or generic standard does not replace exact OEM service information.

## A. UK safety and occupational competence

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| UK-01 | HSE — Electric and hybrid vehicles: https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm | Workshop hazards, vehicle-specific information, stored energy and competence boundaries. | UK health and safety guidance; not an OEM repair procedure. |
| UK-02 | IMI NOS IMIEV01 — Non-HV operations: https://www.ukstandards.org.uk/en/nos-finder/IMIEV01/carry-out-non-high-voltage-operations-on%2C-near-or-with-an-electric-vehicle | Non-HV work on/near/with EVs. | Approved 2024; Version 4; current listing; indicative review 2027. Explicitly not competence to maintain, service or repair HV systems. |
| UK-03 | IMI NOS IMIEV04 — Isolate and re-energise HV systems: https://www.ukstandards.org.uk/en/nos-finder/IMIEV04/isolate-and-re-energise-high-voltage-systems-in-an-electric-vehicle | Distinct isolation and re-energisation competence. | Approved 2024. Task-specific; does not itself establish competence for all HV diagnosis or battery repair. |
| UK-04 | IMI NOS IMIEV05 — EV powertrain and ancillary diagnosis: https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems | Powertrain and ancillary-system diagnostic competence. | Approved 2024; HV battery is expressly covered separately by IMIEV10. |
| UK-05 | IMI NOS IMIEV10 — HV battery diagnosis: https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries | Separate HV battery diagnostic competence. | Approved 2024. Not interchangeable with IMIEV05. |
| UK-06 | IMI NOS IMIEV02a — Provide a first response to a broken-down or accident-damaged EV: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02a/provide-a-first-response-to-a-broken-down-or-accident-damaged-electric-vehicle | First-response risk assessment for an EV that may have HV and/or LV system damage. | Approved 2024. Not a routine workshop diagnostic or repair procedure. |
| UK-07 | IMI NOS IMIEV02b — Manage unstable HV systems: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02b/manage-unstable-high-voltage-systems-in-an-electric-vehicle | Specialist management of an unstable or potentially unstable HV-damaged EV. | Approved 2024. Distinct from IMIEV02a; not a routine workshop diagnostic procedure. |
| UK-08 | HSE — Safe working with vehicle air-conditioning systems (INDG349): https://www.hse.gov.uk/pubns/indg349.pdf | Refrigerant-related competence and safe handling boundary. | HSE guidance; use current applicable requirements and refrigerant-specific information. |

## B. International standards and diagnostic communication

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| STD-01 | ISO 14229-1:2026 — Road vehicles — Unified diagnostic services (UDS) — Part 1: Application layer: https://www.iso.org/standard/87962.html | Diagnostic application-service concepts. | Published June 2026, Edition 4. Does not define every OEM DID, scaling rule, routine or security policy; does not specify implementation requirements. |
| STD-02 | ISO 13400 series — Road vehicles — Diagnostic communication over Internet Protocol (DoIP): https://www.iso.org/standard/57317.html | IP-based diagnostic communication concepts. | Do not infer vehicle support or full diagnostic capability from the presence of Ethernet hardware. Confirm exact edition and part at release. |
| STD-03 | ISO 15118 series — Road vehicles — Vehicle to grid communication interface: https://www.iso.org/committee/54766/x/catalogue/ | EV-to-EVSE communication and charging-system context. | Not a general internal ECU communication standard. Confirm the exact part/edition used for any detailed claim. |
| STD-04 | UNECE Regulation No. 100 — Uniform provisions concerning the approval of vehicles with regard to specific requirements for the electric power train: https://unece.org/transport/vehicle-regulations-wp29/standards/addenda-1958-agreement-regulations-101-120 | Vehicle approval and electric powertrain/REESS safety context. | Approval regulation; not a workshop repair or diagnostic test procedure. |
| STD-05 | ISO 6469-1:2019 — Electrically propelled road vehicles — Safety specifications — Part 1: Rechargeable energy storage system (RESS): https://www.iso.org/standard/68665.html | RESS safety concepts. | Not a complete maintenance or repair-personnel safety manual. |

## C. Technical research and institutional sources

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| RES-01 | NREL / SAE, Chowdhury et al., “Total Thermal Management of Battery Electric Vehicles (BEVs)”, SAE 2018-37-0026; NREL/CP-5400-71288: https://www.nrel.gov/docs/fy18osti/71288.pdf | Example of an integrated refrigerant/coolant thermal-management architecture and research test/simulation. | Published 2018; includes a 2015 Fiat 500e study. One architecture example, not a universal BEV design. |
| RES-02 | US Department of Energy, “Integrated Vehicle Thermal Management — Combining Fluid Loops in Electric Drive Vehicles”: https://www.energy.gov/sites/prod/files/2014/03/f13/ape052_rugh_2013_o.pdf | Historical engineering example of integrated thermal-loop concepts. | Research/technical presentation; not OEM service information or a universal design. |
| RES-03 | NHTSA — Electric and Hybrid Vehicles: https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles | General vehicle safety background. | US jurisdiction; not UK legal guidance. Use HSE/NOS for UK workplace requirements. |

## D. OEM and tool-provider evidence — mandatory for vehicle-specific claims

No generic source in this register authorises universal vehicle-specific thresholds, connector pinouts, DIDs, wiring diagrams, component locations, service routines, battery limits or repair instructions.

For every vehicle-specific case or customer-facing diagnostic procedure, record:
- OEM make/model/year/market/variant applicability;
- exact service-information title and document/reference number;
- revision/date and access date;
- system/ECU covered;
- required tool and software version;
- relevant diagnostic routine/test reference;
- any restrictions or prerequisites;
- permission/licence status for reproduction.

For diagnostic-tool coverage claims, record the tool maker, product, software version, VCI firmware, licence, vehicle/ECU coverage statement and the exact function tested.

## E. Source-use and editorial rules

1. Do not describe a source as “OEM-approved” unless the source itself establishes that status.
2. Do not use generic research to fill a gap in an OEM test procedure.
3. Do not present a standard as a complete safety or repair manual.
4. Separate UK legal/occupational guidance from US or international research.
5. Confirm live status, edition and URL at publication time.
6. Record whether each image is original, licensed, public-domain or used with permission.
7. Use short attributed summaries; do not reproduce copyrighted standards or papers.
8. If a source is inaccessible or paywalled, state that limitation rather than implying its full text was reviewed.

## F. Verification record

On 11 December 2026, official UK NOS Finder entries were checked for IMIEV01, IMIEV04, IMIEV05, IMIEV10, IMIEV02a and IMIEV02b; HSE EV guidance and ISO 14229-1:2026 were also checked. The NREL/SAE thermal-management paper was checked for its title, publication identity and stated example architecture.

This is a source-register check, not a complete independent technical audit of all modules. All entries must be revalidated before publication.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
