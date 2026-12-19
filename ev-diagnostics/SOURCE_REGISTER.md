# EV Diagnostics — master technical source register

**Project:** AutoLogic Academy BEV Diagnostics  
**Register status:** Consolidated development register — verify all entries again at release.  
**Last checked:** 17 December 2026 (targeted official-source recheck; see verification record below)  
**Important:** A source is only authority for its stated scope. A research paper or generic standard does not replace exact OEM service information.

## A. UK safety and occupational competence

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| UK-01 | HSE — Electric and hybrid vehicles: https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm | Workshop hazards, vehicle-specific information, stored energy and competence boundaries. | UK health and safety guidance; not an OEM repair procedure. |
| UK-02 | IMI NOS IMIEV01 — Non-HV operations: https://www.ukstandards.org.uk/en/nos-finder/IMIEV01/carry-out-non-high-voltage-operations-on%2C-near-or-with-an-electric-vehicle | Non-HV work on/near/with EVs. | Approved 2024; Version 4; current listing; indicative review 2027. Explicitly not competence to maintain, service or repair HV systems. |
| UK-03 | IMI NOS IMIEV04 — Isolate and re-energise HV systems: https://www.ukstandards.org.uk/en/nos-finder/IMIEV04/isolate-and-re-energise-high-voltage-systems-in-an-electric-vehicle | Distinct isolation and re-energisation competence. | Approved 2024; Version 4; current listing; indicative review 2027. Task-specific; does not itself establish competence for all HV diagnosis or battery repair. |
| UK-04 | IMI NOS IMIEV05 — EV powertrain and ancillary diagnosis: https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems | Powertrain and ancillary-system diagnostic competence. | Approved 2024; Version 3; current listing; indicative review 2027. HV battery is expressly covered separately by IMIEV10. |
| UK-05 | IMI NOS IMIEV10 — HV battery diagnosis: https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries | Separate HV battery diagnostic competence. | Approved 2024; Version 1; current listing; indicative review 2027. Not interchangeable with IMIEV05. |
| UK-06 | IMI NOS IMIEV02a — Provide a first response to a broken-down or accident-damaged EV: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02a/provide-a-first-response-to-a-broken-down-or-accident-damaged-electric-vehicle | First-response risk assessment for an EV that may have HV and/or LV system damage. | Approved 2024; Version 4; current listing; indicative review 2027. Not a routine workshop diagnostic or repair procedure. |
| UK-07 | IMI NOS IMIEV02b — Manage unstable HV systems: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02b/manage-unstable-high-voltage-systems-in-an-electric-vehicle | Specialist management of an unstable or potentially unstable HV-damaged EV. | Approved 2024; Version 1; current listing; indicative review 2027. Distinct from IMIEV02a; not a routine workshop diagnostic procedure. |
| UK-08 | HSE — Safe working with vehicle air-conditioning systems (INDG349): https://www.hse.gov.uk/pubns/indg349.pdf | Refrigerant-related competence and safe handling boundary. | HSE guidance; use current applicable requirements and refrigerant-specific information. |

## B. International standards and diagnostic communication

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| STD-01 | ISO 14229-1:2026 — Road vehicles — Unified diagnostic services (UDS) — Part 1: Application layer: https://www.iso.org/standard/87962.html | Diagnostic application-service concepts. | Published June 2026, Edition 4. Does not define every OEM DID, scaling rule, routine or security policy; does not specify implementation requirements. |
| STD-02 | ISO 13400-2:2025 — Road vehicles — Diagnostic communication over Internet Protocol (DoIP) — Part 2: Transport protocol and network layer services: https://www.iso.org/standard/13400-2 | DoIP transport/network-layer behaviour, including IP/TCP/UDP communication, vehicle discovery and gateway routing. | Edition 3, published June 2025. ISO catalogue marks it “to be revised” (October 2026) and lists a replacement project under development; recheck at release. It does not establish that a particular vehicle implements DoIP or expose its OEM diagnostic coverage. |
| STD-02a | ISO 13400-4:2016 — DoIP — Part 4: Ethernet-based high-speed data link connector: https://www.iso.org/standard/57317.html | Connector contact allocation and electrical requirements for the vehicle and external test-equipment connector. | Edition 1, published March 2016; reviewed and confirmed October 2026. This is a connector specification, not the DoIP transport/network-layer protocol. |
| STD-03 | ISO 15118-1:2019 — Vehicle to grid communication interface — Part 1: General information and use-case definition: https://www.iso.org/standard/69113.html; ISO 15118-20:2022 — Part 20: 2nd generation network layer and application layer requirements: https://www.iso.org/standard/77845.html | EV-to-EVSE high-level communication and energy-transfer use cases. | Keep each part and amendment distinct. ISO 15118-1 describes the series framework and EVCC/SECC use cases; it does not specify general internal communication between the traction battery and all vehicle ECUs. ISO 15118-20 Amendment 1:2026 is listed by ISO; check exact amendment scope for detailed claims. |
| STD-04 | UNECE Regulation No. 100 — Uniform provisions concerning the approval of vehicles with regard to specific requirements for the electric power train: https://unece.org/transport/vehicle-regulations-wp29/standards/addenda-1958-agreement-regulations-101-120 | Vehicle approval and electric powertrain/REESS safety context. | Approval regulation; not a workshop repair or diagnostic test procedure. |
| STD-05 | ISO 6469-1:2019 — Electrically propelled road vehicles — Safety specifications — Part 1: Rechargeable energy storage system (RESS): https://www.iso.org/standard/68665.html | RESS vehicle-safety requirements. | Edition 3, published April 2019, with Amendment 1:2022. ISO catalogue now marks the 2019 publication “to be revised” and lists ISO/DIS 6469-1 Edition 4 under development. It explicitly does not provide comprehensive safety information for manufacturing, maintenance or repair personnel; do not cite it as a technician repair manual. |
| STD-06 | ISO 11898-1:2024 — Road vehicles — Controller area network (CAN) — Part 1: Data link layer and physical coding sublayer: https://www.iso.org/standard/86384.html | CAN data-link layer and physical coding sublayer, including the specified Classic CAN, CAN FD and CAN XL implementation options. | Edition 3, published May 2024. The standard defines the data-link and physical-coding sublayers; it does not specify how higher-layer functions are handled. A vehicle's implementation option must not be assumed. |
| STD-07 | ITU-T Recommendation X.1381 (03/2023) — Security guidelines for Ethernet-based in-vehicle networks: https://www.itu.int/rec/T-REC-X.1381-202303-I | Security threat analysis, requirements and use cases for Ethernet-based in-vehicle networks. | In force; approved 3 March 2023. Security guidance, not an OEM vehicle network architecture, diagnostic access procedure or penetration-testing authorisation. |

## C. Technical research and institutional sources

| ID | Source | Use in this programme | Authority / limitation |
|---|---|---|---|
| RES-01 | NREL / SAE, Chowdhury et al., “Total Thermal Management of Battery Electric Vehicles (BEVs)”, SAE 2018-37-0026; NREL/CP-5400-71288: https://www.nrel.gov/docs/fy18osti/71288.pdf | Example of an integrated refrigerant/coolant thermal-management architecture and research test/simulation. | Published 2018; includes a 2015 Fiat 500e study. One architecture example, not a universal BEV design. |
| RES-02 | US Department of Energy, “Integrated Vehicle Thermal Management — Combining Fluid Loops in Electric Drive Vehicles”: https://www.energy.gov/sites/prod/files/2014/03/f13/ape052_rugh_2013_o.pdf | Historical engineering example of integrated thermal-loop concepts. | Research/technical presentation; not OEM service information or a universal design. |
| RES-03 | NHTSA — Electric and Hybrid Vehicles: https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles | General vehicle safety background. | US jurisdiction; not UK legal guidance. Use HSE/NOS for UK workplace requirements. |
| RES-04 | Philip Bilfinger et al., “Battery pack diagnostics for electric vehicles: Robustness of the state of health measurement and differential voltage analysis at the vehicle level”, *eTransportation* 28 (2026), Article 100589, DOI: 10.1016/j.etran.2026.100589: https://doi.org/10.1016/j.etran.2026.100589 | Vehicle-level research on SoH and differential-voltage analysis under variations in charging power, ambient temperature, current direction and resting SoC, with repeatability/comparability assessment on Volkswagen ID.3, Cupra Born and Tesla Model 3. | Research on specified models and a defined measurement method. Its repeatability findings depend on controlled boundary conditions; not an OEM warranty test or validation of arbitrary aftermarket SoH tools. |
| RES-05 | Shreeram V. Kulkarni et al., “Advanced battery diagnostics for electric vehicles using CAN based BMS data with EKF and data driven predictive models”, *Scientific Reports* 15, Article 32848 (2025): https://www.nature.com/articles/s41598-025-18042-6 | Published example combining CAN-acquired BMS data with EKF-based SoC estimation, Random Forest SoH prediction, PCA, clustering and DTW analysis. | Specific experimental 15S2P, 48 V, 30 Ah LiFePO₄ pack and study methodology. Do not generalise its model parameters, performance claims or results to production BEV traction packs or all chemistries. **Equation-quality flag:** the published text of Eq. (4), intended to reset SoC at the upper voltage boundary, repeats `V_min` (`V_cell ≥ V_min`) rather than specifying a distinct upper-bound parameter. Treat this as an apparent publication error; do not reproduce or implement that reset expression without author clarification and an independently validated cell/pack-specific model. |
| RES-06 | Feida Chen et al., “Power-Dense Integrated Motor Drive Using a WBG-Enabled Current-Source Inverter for EV Traction Applications”, *IEEE Transactions on Transportation Electrification*, 12(1), 542–555 (2026), DOI: 10.1109/TTE.2025.3617908: https://doi.org/10.1109/TTE.2025.3617908 | Peer-reviewed study of one integrated motor-drive/current-source-inverter architecture using wide-bandgap switches, including power-stage, passive-component, control and cooling considerations; evaluated by simulation and experiment. | Specific research design and operating assumptions. Do not generalise its topology, power density, performance results or component arrangement to all production BEVs; not OEM service information or a repair procedure. |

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

### Targeted official-source recheck — 17 December 2026

The following official pages were reopened and their published scope/status checked:
- HSE, Electric and hybrid vehicles: https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm — confirms design variation, vehicle-specific information, stored energy, residual voltage after switch-off/isolation, and the need for isolation and prove-dead controls before HV work.
- UK NOS Finder: IMIEV01, IMIEV04, IMIEV05, IMIEV10, IMIEV02a and IMIEV02b — the current official entries were checked for scope and competence boundaries. In particular, IMIEV01 and IMIEV02b explicitly do not confer competence to maintain, service or repair HV systems; IMIEV05 excludes HV battery work covered separately by IMIEV10.
- ISO 13400-2:2025: https://www.iso.org/standard/13400-2 — current published DoIP transport/network-layer reference; the ISO catalogue records it as to be revised, with a replacement project under development.
- ISO 13400-4:2016: https://www.iso.org/standard/57317.html — connector requirements only; ISO records the edition as reviewed and confirmed in October 2026.
- ISO 14229-1:2026: https://www.iso.org/standard/87962.html — Edition 4, published June 2026; diagnostic application services, with no implementation requirements specified.
- ISO 11898-1:2024: https://www.iso.org/standard/86384.html — Edition 3, published May 2024; CAN data-link layer and physical coding sublayer.
- ISO 6469-1:2019: https://www.iso.org/standard/68665.html — Edition 3 plus Amendment 1:2022; ISO now lists it as to be revised and identifies ISO/DIS 6469-1 Edition 4 as under development.
- ISO 15118-1:2019 and ISO 15118-20:2022: https://www.iso.org/standard/69113.html and https://www.iso.org/standard/77845.html — EV/EVSE communication scope checked; ISO lists Amendment 1:2026 for ISO 15118-20.

These are catalogue/official-page checks, not review of the complete paywalled standards text. The revised DoIP references and lifecycle notes must be reflected in affected learning modules before release.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
