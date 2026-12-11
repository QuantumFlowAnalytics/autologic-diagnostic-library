# 15 — EV diagnostic equipment, tool coverage and capability assessment

**Status:** Engineering learning module — draft for technical review  
**Scope:** How to evaluate diagnostic-tool capability for BEV work. Tool functions, vehicle coverage, licences, VCI interfaces, online authorisation and supported operations vary by tool, software version, region and vehicle.

## 1. The key principle: a tool's headline capability is not its vehicle coverage

A diagnostic platform may advertise CAN, CAN FD, DoIP, UDS, EV battery diagnosis or bidirectional control. These labels do not establish that it supports every vehicle, ECU, data identifier, routine or protected operation.

Tool capability must be evaluated against the exact:
- vehicle make, model, model year, market and powertrain variant;
- ECU name, supplier and hardware/software identification;
- diagnostic protocol and physical interface;
- diagnostic service, parameter or routine required;
- tool software and VCI firmware version;
- licence, subscription, online account and security authorisation;
- operating conditions and OEM restrictions.

A generic OBD-II connection is not proof of access to the BMS, inverter, OBC, DC–DC converter, thermal controllers or vehicle gateways.

## 2. Capability layers

| Layer | What to verify | Common misunderstanding |
|---|---|---|
| Vehicle coverage | Exact model/year/variant and ECU coverage list | “Supports this manufacturer” means every model and module is supported |
| Physical interface | CAN, CAN FD, Ethernet/DoIP and VCI support as required | An Ethernet socket means the required DoIP route is supported |
| Protocol | Diagnostic services and transport supported | UDS support means all OEM services are available |
| ECU data | DTC definitions, DIDs, scaling, units and status | A parameter label is self-explanatory or universally scaled |
| Active tests/routines | Exact ECU, function, preconditions and restrictions | “Bidirectional” means every actuator/routine can be operated |
| Security/authorisation | Required online account, subscription and approved access | A tool can bypass OEM security because it can communicate |
| Programming/configuration | Supported modules, stable supply, recovery and OEM process | Coding or programming support is universal and risk-free |
| Reporting | Raw data export, timestamps, status, freeze-frame and audit trail | A screenshot alone is a complete diagnostic record |

## 3. Diagnostic tool capability matrix

Use this matrix before selecting equipment for a specific job. It is intentionally a blank assessment template; no vendor capability is assumed.

| Function required | Evidence to obtain | Result |
|---|---|---|
| Full vehicle scan | Exact vehicle coverage statement and ECU list | Supported / limited / not supported / unverified |
| BMS DTC and status | BMS coverage, DTC status and definitions | Supported / limited / not supported / unverified |
| Battery live data | Named parameters, units, scaling and update rate | Supported / limited / not supported / unverified |
| Charge-system diagnosis | AC/DC system and OBC/charge-control coverage | Supported / limited / not supported / unverified |
| Inverter/motor data | ECU coverage, torque, speed and feedback definitions | Supported / limited / not supported / unverified |
| Thermal data | Battery/powertrain/HVAC controller coverage | Supported / limited / not supported / unverified |
| LV/DC–DC data | Converter status, LV measurements and wake/sleep information | Supported / limited / not supported / unverified |
| Network diagnostics | Gateway topology, network status and supported interfaces | Supported / limited / not supported / unverified |
| Active tests | Exact routine, ECU, preconditions and risks | Supported / limited / not supported / unverified |
| OEM protected functions | Approved authorisation route and subscription | Supported / limited / not supported / unverified |
| Data export | Raw values, units, timestamps, DTC status and report format | Supported / limited / not supported / unverified |

## 4. Evidence hierarchy for tool claims

Prioritise evidence in this order:
1. Current OEM diagnostic information or approved OEM tool documentation for the exact vehicle.
2. Tool manufacturer coverage list and function-specific release notes for the exact software/VCI version.
3. Approved technical support response identifying the exact ECU and function.
4. Repeatable, documented behaviour on the exact vehicle under controlled conditions.
5. Marketing material or general protocol support statements — useful for discovery, insufficient for capability confirmation.

Record the source and date. A coverage list may change with software updates, subscriptions or vehicle-market differences.

## 5. How to report a tool limitation accurately

Use precise wording:
- “The tool communicated with the VCU but did not list the BMS.”
- “The BMS was identified, but the requested cell-temperature parameter was not available.”
- “The ECU returned a security/access restriction.”
- “The scan tool displayed a parameter, but its scaling and definition could not be verified.”
- “The tool manufacturer lists the function as unsupported for this model year.”

Avoid statements such as “the ECU is faulty” when the evidence only demonstrates that the selected tool did not establish communication.

## 6. Diagnostic record template

For every diagnostic session, record:
- tool brand, model and serial identifier where appropriate;
- software version, subscription and VCI firmware;
- connection method and interface used;
- vehicle VIN/variant and ECU identification;
- module coverage: responded, not responding, not supported or not attempted;
- DTCs with status, occurrence information and timestamps where available;
- live-data parameter names, units, scaling and operating conditions;
- active tests/routines attempted and their OEM preconditions;
- any access/security message;
- exported report or raw data file reference;
- limitations and unresolved questions.

## 7. Security and safe-use boundary

This module does not teach security bypass, credential extraction, seed/key calculation, gateway circumvention, immobiliser defeat, unauthorised coding or firmware modification. Use authorised OEM/tool-provider access and follow the approved process.

Do not run active tests or routines merely because a scan tool exposes a button. Confirm the exact OEM function, preconditions, vehicle state, risk and competence required. A diagnostic command may operate a safety-critical system or alter vehicle configuration.

## 8. Source register

- **S1 — ISO 14229-1:2026, Road vehicles — Unified diagnostic services (UDS):** diagnostic application services; does not define every OEM DID, scaling rule, routine or security policy. https://www.iso.org/standard/87962.html
- **S2 — ISO 13400 series, Road vehicles — Diagnostic communication over Internet Protocol (DoIP):** IP-based diagnostic communication; implementation and vehicle support are specific. https://www.iso.org/standard/57317.html
- **S3 — UK NOS IMIEV05:** powertrain and ancillary diagnosis; reinforces the need for competence and vehicle-specific technical information. https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S4 — HSE, Electric and hybrid vehicles:** manufacturer-specific information and safe work controls. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm

## 9. QA and release status

**Checks performed during drafting**
- Tool coverage is separated from protocol capability.
- UDS support is not equated with complete OEM data/routine support.
- A communication failure is not automatically attributed to an ECU.
- The matrix distinguishes supported, limited, unsupported and unverified functions.
- Security bypass and unauthorised programming are excluded.

**Outstanding before customer publication**
- Add a tool-neutral capability worksheet with print/export layout.
- Verify standards references and current editions at final release.
- Add a synthetic example of a partially supported diagnostic session.
- Independent review by an EV diagnostic-tool specialist.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
