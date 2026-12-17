# 03 — EV diagnostic equipment and data capability

**Status:** Engineering learning module — draft for technical review  
**Scope:** Tool selection and capability assessment for BEV diagnosis. This module does not authorise HV work or imply that a scan tool can replace OEM information, safe systems of work or technician competence.

## 1. The diagnostic-tool principle

A diagnostic tool is only useful when its actual coverage matches the vehicle, ECU, software version and task. A connector that physically fits, a successful generic OBD-II connection or a menu labelled “EV” does not prove access to battery, inverter, charging, isolation-monitor or manufacturer-specific functions.

Before choosing a tool, define the question:

- What vehicle and exact variant is being diagnosed?
- Which ECU or system owns the function?
- Is the task reading standard emissions-related data, enhanced vehicle data, OEM guided diagnosis, functional testing or specialist HV measurement?
- Does the tool support this vehicle, model year, ECU, software level and operation?
- Is the technician competent and authorised for the task?

## 2. Capability matrix

| Equipment / information class | Typical capability | What it does not prove or guarantee |
|---|---|---|
| Generic OBD-II reader | Standardised emissions-related diagnostics and supported generic data | Full access to BMS, inverter, OBC, battery cell data, isolation monitoring, OEM routines or secure functions |
| Enhanced multi-system scan tool | Manufacturer/model-dependent access to additional ECUs, DTCs and live data | Complete coverage of every ECU, data item, software version, active test or coding function |
| OEM diagnostic platform | Manufacturer-specific guided tests, data, routines and service functions where licensed and supported | Permission or competence to perform HV work; universal coverage outside its OEM |
| OEM wiring diagrams and service information | Correct vehicle-specific circuit, connector, component location, test conditions and repair procedure | A substitute for safe work controls, training or correct test equipment |
| LV electrical test equipment | Low-voltage battery, supply, ground and circuit checks within its rating and intended use | Safe access to HV circuits or permission to probe orange-cable systems |
| Oscilloscope and suitable probes | Time-domain electrical signals and selected sensor/communication analysis where access is authorised and equipment is appropriate | Automatic interpretation of proprietary signals; safe HV measurement unless the complete measurement system is specifically rated and used by competent personnel |
| Insulation-resistance / HV test equipment | Specialist tests only where prescribed by the OEM and appropriate to the vehicle/system | A generic pass/fail threshold applicable to every EV; suitability for every connected ECU or component |
| EVSE / charging test equipment | Supply, EVSE and charging-interface checks within the tester's defined scope | Proof that the vehicle OBC, battery or charge-control system is fault-free |
| Thermal imaging / temperature instruments | Non-contact thermal observations and comparative evidence within instrument limits | Internal cell condition, electrical integrity or a definitive fault diagnosis from surface temperature alone |
| Battery test / analysis platform | Battery-related measurements or data analysis within the platform's documented capability | OEM acceptance criteria, true SoH equivalence across brands or permission to open/repair a pack |

## 3. Tool selection record

Before using a tool, record:

1. Manufacturer, model and hardware version.
2. Software version and subscription/licence state.
3. Vehicle coverage reference and last update date.
4. Exact ECU and function being accessed.
5. Whether the data item is generic, enhanced or OEM-specific.
6. Units, scaling, status and test conditions supplied by the tool.
7. Any stated limitation, unavailable function or unsupported ECU.
8. Whether the proposed test is within the operator's competence and the equipment's rating.

A tool coverage claim should be verified against the tool manufacturer's current coverage list and, where possible, the exact vehicle/ECU. Do not generalise from a different model year or a visually similar vehicle.


## 3A. Report capability using evidence-based terms

When documenting tool results, distinguish:
- **Demonstrated:** the exact function returned the expected result on the identified vehicle/ECU in the recorded session.
- **Partial:** some data or operations were available, but the required function was incomplete.
- **Unavailable in this session:** the function could not be obtained under the tested conditions; this is not proof of permanent product-level non-support.
- **Unsupported — confirmed:** the tool manufacturer explicitly excludes that exact vehicle/ECU/function combination for the stated version and licence.
- **Unverified:** no adequate evidence has been obtained.

A missing menu item, timeout, rejected request or security restriction must not automatically be reported as “not supported”. Record the observed behaviour, conditions and source. This terminology is expanded in Module 15.

## 4. Data interpretation discipline

### DTCs

A DTC identifies a monitored condition or reported failure according to the ECU's diagnostic strategy. It is not, by itself, proof that the named component is defective.

Capture:
- ECU identity and software/calibration where available;
- DTC number and exact text as returned;
- current, pending, historic, intermittent or manufacturer-specific status;
- occurrence count, timestamp and environmental/freeze-frame data where supported;
- related DTCs across other ECUs;
- pre-clear scan and post-repair scan.

### Live data

For each parameter, record:
- exact parameter name and source ECU;
- units and scaling;
- actual value and operating condition;
- commanded/requested value if available;
- plausibility against related parameters;
- OEM definition and specification where available.

Do not compare values from different manufacturers or tools as though the labels and scaling are necessarily identical.

### Active tests and routines

An active test may change system state or command a component. A menu entry does not establish that the function is safe or appropriate to run. Confirm OEM prerequisites, vehicle state, warnings, tool instructions and operator competence. Do not use generic instructions to command contactors, bypass interlocks or operate HV components.

## 5. Symptom-to-tool planning

| Diagnostic question | Minimum information path | Escalation when needed |
|---|---|---|
| Why will the vehicle not enter READY? | Full-vehicle scan where supported, LV supply evidence, ECU communication and OEM READY-state information | OEM guided diagnosis and trained HV specialist where the fault path requires it |
| Why is propulsion limited? | Battery power limits, inverter/motor status, thermal data, DTC context and requested/actual torque where available | OEM data definitions, approved functional tests and specialist equipment |
| Why does AC charging fail? | EVSE/supply evidence, charge-session status, inlet/lock state, OBC and charge-control data | OEM charging-system test plan and compatible EVSE test equipment |
| Why does DC charging fail? | EVSE session data, vehicle charge request/limits, BMS status, thermal and communication data | OEM DC charging procedure and specialist charging support |
| Why is the LV battery discharged? | LV battery test, DC-DC state, vehicle wake/sleep history and specified current measurements | OEM sleep-current process, network investigation and parasitic-load isolation |
| Is battery condition abnormal? | OEM-supported BMS data, test conditions, history and battery-specific diagnostic plan | Specialist battery assessment under IMIEV10 competence and OEM instructions |

## 6. Safety boundary for measurement equipment

The presence of a high-voltage rating on one probe, meter or accessory does not make an entire measurement setup suitable for an EV task. The instrument, leads, probes, adapters, connection method, measurement category, voltage rating, environmental conditions and operator competence must all be suitable.

This learning module intentionally gives no generic HV probing, insulation testing, pack opening, prove-dead or isolation sequence. Those procedures must come from the exact vehicle manufacturer's instructions and be performed by appropriately trained and authorised personnel using suitable equipment and workplace controls.

The UK IMI National Occupational Standards distinguish EV powertrain and ancillary diagnosis (IMIEV05) from HV battery diagnosis and testing (IMIEV10). IMIEV05 includes systematic evidence collection, manufacturer specifications, diagnostic equipment and post-repair validation. IMIEV10 addresses the HV battery competence area separately.

## 7. Source register

- **S1 — IMI / UK NOS IMIEV05:** https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S2 — IMI / UK NOS IMIEV10:** https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries
- **S3 — HSE: Electric and hybrid vehicles:** https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S4 — APC UK: Power electronics onboard electric vehicles:** https://www.apcuk.co.uk/wp-content/uploads/2023/02/Power-Electronics-Value-Chain-Insight-report.pdf

## 8. QA and release status

**Checks performed during drafting**

- Generic OBD-II, enhanced multi-system and OEM diagnostic access are explicitly distinguished.
- Tool access is not confused with HV competence or permission.
- Data interpretation requires ECU identity, units, scaling and operating conditions.
- DTCs are treated as evidence, not component verdicts.
- Active tests are treated as potentially state-changing operations.
- No generic HV test sequence, threshold, pinout or bypass instruction is supplied.
- Battery diagnosis is distinguished from general powertrain diagnosis.

**Outstanding before customer publication**

- Add a dated, version-controlled coverage matrix for selected diagnostic platforms only after checking current manufacturer documentation.
- Add example scan reports with all personal and vehicle-identifying data removed, or clearly labelled synthetic examples.
- Independently verify each equipment capability statement against the relevant manufacturer's current documentation.
- Build interactive filters/tabs for equipment class, diagnostic task and competence boundary.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
