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


## 3A. Classification rules — do not overstate a test result

Use these terms consistently in the matrix and in customer-facing reports:

| Classification | Meaning | Evidence required |
|---|---|---|
| **Supported — demonstrated** | The exact function worked on the identified vehicle/ECU during the recorded session. | Session record showing vehicle/ECU identity, tool/software/VCI versions, function and returned result. |
| **Limited — partial** | Some part of the function worked, but required data, definition, status or operation was missing or incomplete. | Exact successful and missing elements recorded separately. |
| **Unavailable in this session** | The function or data was not exposed or could not be obtained in the tested session. | Record the observed menu, response or access limitation and test conditions. This does not prove the tool can never support it. |
| **Unsupported — confirmed** | The tool provider explicitly excludes the exact vehicle/ECU/function combination for the stated software and licence configuration. | Current manufacturer coverage document or written technical-support confirmation, with date and version. |
| **Unverified** | There is insufficient evidence to classify capability. | State what has not been checked; do not infer support or non-support. |

**Important distinction:** a function absent from a menu, a failed request, a timeout or a security restriction normally establishes only that it was unavailable in that session. It does not establish confirmed product-level non-support. Likewise, a successful ECU identification demonstrates communication and identification only; it does not prove access to every DTC, DID, routine or protected service.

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
- **S2 — ISO 13400-2:2025, Road vehicles — Diagnostic communication over Internet Protocol (DoIP) — Part 2: Transport protocol and network layer services:** DoIP transport/network-layer requirements, including IP, TCP/UDP, vehicle discovery and gateway routing. ISO lists the 2025 edition as published and “to be revised”, with ISO/CD 13400-2 Edition 4 under development; recheck at release. https://www.iso.org/standard/13400-2
- **S3 — ISO 13400-4:2016, DoIP — Part 4: Ethernet-based high-speed data link connector:** connector contact allocation and electrical requirements only; ISO records the edition as reviewed and confirmed in October 2026. It is not the DoIP transport/network-layer protocol. https://www.iso.org/standard/57317.html
- **S4 — UK NOS IMIEV05:** powertrain and ancillary diagnosis; reinforces the need for competence and vehicle-specific technical information. https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S5 — HSE, Electric and hybrid vehicles:** manufacturer-specific information and safe work controls. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm


## 9. Synthetic tool-coverage assessment — communication is not capability

**Training example only:** the tool, vehicle, ECU names and results are fictional. This is not a statement about any real diagnostic platform or vehicle.

### Job requirement

A technician needs to investigate a battery-temperature-related charging-power limitation on a fictional BEV. The required evidence includes BMS DTC status, battery temperature channels, charge-power limit, thermal controller status and EVSE session information.

### Tool result

| Required function | Synthetic tool result | Capability classification |
|---|---|---|
| Identify VCU | ECU responds; identity displayed | Supported for this session |
| Identify BMS | ECU responds; identity displayed | Supported for this session |
| Read BMS DTCs | DTC list and status returned | Supported for this session |
| Read battery temperature channels | Two generic temperature values displayed; sensor mapping and scaling not documented | Limited / unverified |
| Read BMS charge-power limit | Parameter not listed | Not available in this session |
| Read thermal controller | ECU identified; live data unavailable | Limited |
| Read EVSE session log | Not a vehicle ECU function; separate EVSE record required | Not provided by this tool |
| Run thermal actuator routine | Routine visible but OEM preconditions and risk not verified | Do not execute |

### Correct capability statement

“The tool identified the VCU and BMS and returned BMS DTCs for this vehicle session. It displayed two temperature parameters, but their sensor mapping and scaling were not verified. The BMS charge-power limit was not available, and thermal-controller live data could not be retrieved. The tool therefore did not provide enough verified data to determine the origin of the charging-power limitation. EVSE session records and the applicable OEM diagnostic information are still required.”

### Key reasoning

1. ECU identification proves that a module responded; it does not prove complete diagnostic coverage.
2. A displayed parameter is not fully interpretable without a verified definition, unit, scaling and sensor context.
3. An unavailable parameter is a tool/data limitation, not evidence that the vehicle has no such function.
4. A visible active-test button is not permission to execute the routine.
5. EVSE logs and vehicle diagnostic data are different evidence sources and may need to be correlated by timestamp.

### Learner task

Classify every row as supported, limited, unavailable or unverified. Identify the minimum additional evidence needed before stating whether the limitation is battery-led, thermal-led or EVSE-related.

**Teaching point:** report what the tool actually demonstrated, not what its marketing description implies.


## 10. QA and release status

**Checks performed during drafting**
- Tool coverage is separated from protocol capability.
- UDS support is not equated with complete OEM data/routine support.
- A communication failure is not automatically attributed to an ECU.
- The matrix distinguishes supported, limited, unsupported and unverified functions.
- Security bypass and unauthorised programming are excluded.

**Outstanding before customer publication**
- Add a tool-neutral capability worksheet with print/export layout.
- Verify standards references and current editions at final release.
- Verify the existing Section 9 synthetic partial-coverage example and its classifications against the evidence rules in Section 3A.
- Independent review by an EV diagnostic-tool specialist.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
