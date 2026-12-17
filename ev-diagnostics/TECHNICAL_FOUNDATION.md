# AutoLogic Academy — Electric Vehicle Diagnostics
## Technical foundation, scope and quality standard
**Workstream:** EV Diagnostics (separate from the released generic OBD-II toolkit)  
**Status:** Research foundation — not a customer release  
**Revision:** 0.1  
**Evidence baseline:** 11 December 2026  
**Targeted standards update:** 17 December 2026 (official catalogue and UK NOS page checks; see `SOURCE_REGISTER.md`; not a full module revalidation)

---

## 1. Purpose and product boundary

Develop a technically rigorous, evidence-led diagnostic learning and reference resource for battery electric vehicles (BEVs). The first release will focus on BEVs. Hybrid, plug-in hybrid, range-extended and fuel-cell vehicles will be identified where a principle overlaps, but will not be silently treated as architecturally identical to BEVs.

This resource is an educational diagnostic reference. It is not an OEM repair manual, a substitute for vehicle-specific service information, a high-voltage qualification, or authority to perform live high-voltage work. It will not instruct an unqualified reader to open, probe, isolate, repair or re-energise a high-voltage system.

The existing generic OBD-II toolkit remains a separate product and is not to be altered by this workstream.

## 2. Governing evidence and competence framework

The content is structured around current UK National Occupational Standards (NOS), HSE safety guidance and applicable international standards. A standard's scope must not be overstated: a vehicle type-approval or product-safety standard is not automatically a workshop repair procedure.

### 2.1 UK National Occupational Standards

- **IMIEV05 — Diagnose and rectify faults in an electric vehicle powertrain and ancillary systems.** Current version 3, approved 2024, indicative review 2027. Covers electrical, mechanical and fluid faults in EV powertrain and high-voltage ancillary systems; the high-voltage battery is explicitly covered separately by IMIEV10. Its diagnostic sequence includes identifying and verifying the fault, collecting and evaluating evidence, testing logically, rectifying and checking systems.
  Source: https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems

- **IMIEV10 — Diagnose, test and rectify faults in electric vehicle high-voltage batteries.** Current, approved 2024, indicative review 2027. Covers battery condition and faults, manufacturer specifications, test evidence, records, rectification and post-repair verification. The standard warns that this work involves diagnostic testing on a live system and is for suitably trained and experienced personnel.
  Source: https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries

- **IMIEV04 — Isolate and re-energise high-voltage systems in an electric vehicle.** This is a distinct competence area. Isolation and re-energisation procedures must be vehicle-specific and undertaken only by personnel with the appropriate training, competence, equipment and authority.
  Source: https://www.ukstandards.org.uk/en/nos-finder/IMIEV04/isolate-and-re-energise-high-voltage-systems-in-an-electric-vehicle

- **IMIEV02a — Provide a first response to a broken-down or accident-damaged electric vehicle.** This covers a distinct first-response risk-assessment role where HV and/or LV systems may be damaged; it is not a substitute for the separate IMIEV02b unstable-HV competence.
  Source: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02a/provide-a-first-response-to-a-broken-down-or-accident-damaged-electric-vehicle

- **IMIEV02b — Manage unstable high-voltage systems in an electric vehicle.** Emergency/unstable-vehicle awareness is a separate subject and must not be presented as ordinary diagnostic competence.
  Source: https://www.ukstandards.org.uk/en/nos-finder/IMIEV02b/manage-unstable-high-voltage-systems-in-an-electric-vehicle

### 2.2 HSE safety basis

HSE guidance requires high-voltage systems to be isolated and secured against inadvertent reconnection, then proven dead by testing before work is undertaken. Isolation does not mean stored energy has disappeared: batteries and components may retain dangerous energy, and some components may retain charge. Manufacturer instructions, suitable equipment and relevant competence are essential.

Source: https://www.hse.gov.uk/MVR/topics/electric-hybrid.htm

**Editorial rule:** Never turn this summary into a generic step-by-step isolation instruction. The exact safe system of work, waiting periods, test points, proving procedure, PPE and re-energisation sequence are vehicle- and task-specific. Refer the reader to current OEM procedures and their employer's safe system of work.

### 2.3 International standards — scope discipline

- **UNECE Regulation No. 100 (UN R100):** vehicle approval requirements relating to electric power trains and rechargeable electrical energy storage systems. Use for regulatory/vehicle safety context, not as a workshop diagnostic procedure.
- **ISO 6469-1:2019:** safety requirements for rechargeable energy storage systems (RESS). The published edition includes Amendment 1:2022. The ISO catalogue now marks the 2019 edition “to be revised” and lists ISO/DIS 6469-1 Edition 4 under development. The published standard explicitly does not provide comprehensive safety information for manufacturing, maintenance and repair personnel; do not cite it as a technician repair manual.
  Sources: https://www.iso.org/standard/68665.html and https://www.iso.org/standard/88540.html
- **ISO 14229-1:2026 (UDS):** diagnostic communication services between a diagnostic tester and vehicle ECUs, including reading vehicle identification and real-time data, reading/clearing diagnostic information, actuator control and routines. It defines diagnostic services, not universal EV DTC meanings, OEM data identifiers, security access or physical test procedures.
  Source: https://www.iso.org/standard/87962.html
- **ISO 15118-1:2019 and ISO 15118-20:2022:** EV-to-EVSE high-level communication and energy-transfer use cases. The ISO 15118 series does not specify general internal communication between the traction battery and all vehicle ECUs. Keep charging-station communication distinct from internal vehicle CAN/LIN/Ethernet diagnostics. ISO lists Amendment 1:2026 for ISO 15118-20; verify the amendment's scope before making detailed claims.
  Sources: https://www.iso.org/standard/69113.html and https://www.iso.org/standard/77845.html

## 3. Product architecture and content modules

### Module A — EV architecture and energy flow
- BEV system block diagrams: traction battery/RESS, contactors, pre-charge path, inverter, motor, reduction gear, DC-DC converter, 12 V system, on-board charger, charge inlet, thermal loops, control modules and vehicle networks.
- Distinguish AC charging path, DC fast-charging path, traction power path and low-voltage support path.
- Explain the role of the BMS, vehicle control unit, inverter/motor controller, on-board charger, EVCC and EVSE.
- Mark platform variation explicitly; no single schematic is presented as universal.

### Module B — High-voltage battery and BMS
- Cell, module and pack architecture; series/parallel arrangements; voltage, current and temperature sensing; contactors and pre-charge; current measurement; insulation monitoring; interlock monitoring; thermal management.
- State of charge (SoC), state of health (SoH), state of power (SoP), usable energy and capacity estimation: definitions, limitations, estimator dependence and conditions affecting reported values.
- Cell-voltage spread and imbalance: distinguish measurement spread from proven cell failure; account for SoC, temperature, rest/load condition, balancing state, sensor accuracy and OEM limits.
- Battery condition assessment: use OEM-defined procedures and data; avoid universal pass/fail thresholds.
- Fault pathways: sensor plausibility, wiring/connectors, contactor/pre-charge, isolation, cooling, cell/module deviation, communication and software/calibration.
- Pack opening, live probing, module repair and internal battery testing are outside general-reader procedures.

### Module C — Inverter, motor and drivetrain
- DC link, inverter switching, phase-current control, motor position feedback (resolver/encoder or platform-specific alternatives), motor temperature sensing, regenerative braking and reduction gear.
- Separate electrical, control, mechanical and thermal fault hypotheses.
- Diagnostic interpretation must use the vehicle's actual motor topology and OEM data; do not assume all EVs use the same motor type or position sensor.

### Module D — Charging systems
- AC charging: supply, EVSE, charge inlet, proximity/control pilot where applicable, on-board charger, interlocks and charging authorisation.
- DC charging: EVSE power conversion, vehicle charge control, contactor strategy, battery limits, thermal conditioning and communication.
- ISO 15118 high-level communication is distinct from internal vehicle diagnostics. Include protocol/version/platform caveats.
- Symptom-led workflows for no charge, interrupted charge, reduced charge rate, AC-only/DC-only failure, charge-port lock faults and charging communication faults.
- Do not publish universal pinouts, voltage limits, current limits or handshake timing as if they apply to every vehicle.

### Module E — DC-DC converter and 12 V system
- 12 V battery state, converter enable conditions, output regulation, wake/sleep behaviour, power distribution and network effects.
- Diagnostic priority: establish low-voltage supply integrity and wake-up conditions before interpreting multiple secondary module communication faults.
- Distinguish converter failure from 12 V battery, connection, fuse, ground, control, interlock and software causes.

### Module F — Thermal management
- Battery, motor, inverter and cabin thermal circuits; pumps, valves, heat exchangers, refrigerant systems, sensors and control strategies.
- Explain how ambient temperature, battery temperature, charge demand, drive demand and thermal conditioning affect performance and charge rate.
- Vehicle-specific refrigerant and high-voltage heater precautions must be explicit.

### Module G — Vehicle networks and diagnostics
- CAN/CAN FD, LIN and automotive Ethernet where applicable; gateway architecture, network wake/sleep, ECU addressing and topology variation.
- UDS (ISO 14229) services and transport layers, including the distinction between standardised service concepts and OEM-specific DIDs, routines, session/security behaviour and DTC definitions.
- Distinguish an ECU reporting a fault from the root cause; analyse supply, ground, network, enable conditions, plausibility and correlated faults.
- Diagnostic tool capability matrix: generic OBD-II, enhanced OEM-capable scan tools, pass-through/reprogramming interfaces, battery analysis equipment and HV test equipment. Do not imply a generic OBD-II reader can access every EV module or perform OEM routines.

### Module H — Diagnostic method and case studies
Every case study will use a repeatable evidence chain:
1. Customer complaint and operating conditions.
2. Vehicle identity: make, model, year, variant, battery/motor/charging configuration and software level where available.
3. Safety/competence boundary and work scope.
4. Initial scan: all-module DTCs, status, freeze-frame/environmental data and timestamps where supported.
5. Symptom reproduction under controlled, safe conditions.
6. Technical information and OEM test specification.
7. Competing fault hypotheses.
8. Tests performed, equipment, conditions and measured results.
9. Evidence evaluation and root-cause reasoning.
10. Repair/rectification record (or referral where outside competence).
11. Post-repair verification and complete system rescan.
12. Limitations, uncertainty and lessons learned.

Cases must be clearly labelled as real anonymised workshop cases, controlled illustrative examples or synthetic training scenarios. Never imply a synthetic case is a real repair.

## 4. Diagnostic reasoning standard

- A DTC is evidence of a monitored condition, not proof that the named component has failed.
- Begin with vehicle identification, customer symptoms, safety triage and relevant OEM information.
- Record the entire vehicle scan before clearing anything; preserve status, freeze-frame and contextual data where available.
- Establish 12 V supply integrity, grounds, wake state and network health where relevant before treating multiple communication codes as independent component failures.
- Compare measurements with the exact vehicle manufacturer's specification and test conditions. No universal voltage, resistance, insulation, cell-spread, temperature or charge-rate threshold is to be invented.
- Separate observation, measurement, inference and confirmed root cause in all content.
- Explain alternative causes and the evidence that would discriminate between them.
- Include a post-repair functional check and rescan; record any remaining limitations.

## 5. Source and evidence policy

Priority order:
1. Vehicle manufacturer service information, wiring diagrams, technical service bulletins, specifications and approved diagnostic procedures for the exact vehicle/variant.
2. UK legislation, HSE guidance and current UK National Occupational Standards.
3. Official standards bodies and regulatory publications (ISO, IEC, UNECE, BSI where accessible).
4. Peer-reviewed engineering literature and recognised technical institutions.
5. Reputable component/system suppliers' technical documentation, clearly identified as supplier material.
6. Secondary sources only for leads; never as sole support for a safety-critical or specification claim.

For each technical claim, record:
- Claim and intended use.
- Exact source title, issuing body, edition/revision/date and URL.
- Vehicle/platform applicability, if any.
- Whether the source is normative, regulatory, OEM-specific, research, supplier or secondary.
- Verification date.
- Confidence and known limitations.

Do not reproduce copyrighted OEM procedures, paywalled standards or proprietary DTC datasets. Summarise appropriately, cite the source and link readers to authorised access.

## 6. Safety and scope labels

Each practical topic will carry one of these labels:

- **LOW-VOLTAGE / NON-HV:** work limited to systems demonstrably outside the vehicle's hazardous-voltage domain, subject to OEM precautions.
- **HV-AWARENESS ONLY:** explanation of system behaviour and diagnostic interpretation; no physical intervention instructions.
- **TRAINED HV PERSONNEL ONLY:** activity requires the relevant training, competence, authorisation, PPE, equipment and OEM safe system of work.
- **OEM-RESTRICTED / SPECIALIST:** procedures requiring manufacturer-authorised information, specialist facilities or specialist battery capability.

These labels are educational controls, not a substitute for a task-specific risk assessment or competence assessment.

## 7. Quality assurance gates

No module is ready for publication until it passes all applicable checks:

### Technical accuracy
- Every safety-critical claim has an authoritative source.
- Numerical values have a traceable, applicable specification and stated conditions.
- No generic threshold is presented as universal.
- DTC descriptions and diagnostic interpretations are not confused.
- BEV-specific architecture is not incorrectly generalised to HEV/PHEV/FCEV.

### Diagnostic quality
- Workflows distinguish symptoms, DTCs, causes, tests and confirmation.
- Competing hypotheses and falsification tests are included.
- Test conditions and equipment limitations are stated.
- Root-cause conclusions are proportional to evidence.
- Post-repair verification is specified.

### Safety
- No unqualified live-HV testing, isolation, pack-opening or repair instructions.
- HSE and OEM requirements are accurately represented.
- Stored energy and residual hazards are not overlooked.
- Referral/escalation boundaries are explicit.

### Editorial and software
- UK English, consistent units and defined acronyms.
- Clear diagrams with legends, current flow and voltage-domain boundaries.
- Responsive layout and accessible contrast/typography.
- Links checked; citations resolve to the cited source.
- Code/data validation, search tests, regression tests and mobile checks before deployment.
- No changes to the released generic OBD-II product or Payhip package without a separate approved release.

## 8. Known gaps — deliberately not filled by assumption

- OEM-specific battery limits, cell-voltage thresholds, isolation test values, pre-charge timings, contactor logic, torque values, pinouts and test sequences require exact manufacturer documentation.
- Vehicle-specific diagnostic identifiers, DTC subtypes, routines and security access are not universal.
- A complete current OEM source library cannot be claimed until source access and licensing are established.
- ISO/IEC standards may be paywalled; this foundation records their scope but does not reproduce their text.
- Battery chemistry, pack design, motor topology, charging architecture and network topology vary by manufacturer, model, model year and software revision.

## 9. Initial acceptance criteria for the first technical release

The first release should be a BEV diagnostic foundation, not an encyclopaedia of unsupported model-specific claims. It must include:
- A verified BEV system architecture and energy-flow map.
- A clear safety/competence framework.
- A structured symptom-led diagnostic framework for battery/BMS, charging, 12 V/DC-DC, inverter/motor, thermal and network faults.
- A source register with traceable references.
- At least six fully evidenced case studies, with synthetic examples clearly labelled if no real case evidence is available.
- A capability/limitations matrix for diagnostic equipment and communication standards.
- A documented QA report with pass/fail results and unresolved limitations.

**Release rule:** do not publish or sell the EV resource until all acceptance criteria are met and unresolved safety-critical gaps are closed.
