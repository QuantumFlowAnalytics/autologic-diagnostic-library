# 05 — BEV charging systems and fault diagnosis

**Status:** Engineering learning module — draft for technical review  
**Scope:** AC and DC conductive charging at system level. Vehicle inlet design, power paths, communications, control strategy and diagnostic access vary by manufacturer and market.  
**Boundary:** This is not an EVSE installation guide, HV isolation procedure, connector pinout, live test instruction or OEM repair procedure.

## Illustrated AC and DC charging paths

![Side-by-side functional comparison of AC charging through the onboard charger and DC charging through the vehicle DC charging path](assets/bev-ac-dc-charging-paths.svg)

**How to interpret the diagram:** the AC route shows the vehicle onboard charger performing AC-to-DC conversion. The DC route shows the external DC EVSE performing the principal conversion, with the vehicle's OEM-specific DC charging path managing connection to the battery-side system. The purple dashed line represents EV–EVSE signalling and communication, not the high-power conductor route.

**Diagnostic lesson:** a successful DC session does not prove the onboard AC charger is healthy, because the OBC's AC conversion stage is not the principal DC charging conversion path. Conversely, an AC charging failure does not by itself condemn the OBC; the EVSE, supply, cable, inlet, signalling, LV wake-up, BMS permission and thermal conditions must also be considered.

## 1. The charging system is a vehicle–EVSE system

Charging is not controlled by the vehicle alone. Successful charging depends on the vehicle, charging equipment (EVSE), supply, cable/connector, communication, safety interlocks, thermal conditions and battery acceptance limits working together.

A failed session may therefore be caused by the vehicle, EVSE, installation/supply, user authentication, network service or operating conditions. The first diagnostic task is to establish where the session fails and what evidence is available from both sides.

## 2. AC and DC charging — distinct energy paths

### AC charging

1. The external supply and EVSE provide AC under the applicable charging arrangement.
2. The vehicle detects and communicates with the EVSE using the applicable signalling/communication method.
3. The vehicle's onboard charger (OBC) converts AC to DC for the traction battery.
4. The BMS and vehicle controllers manage permissible charging current/power, battery conditions and system status.

The maximum AC charging rate is constrained by the supply/EVSE, cable and connector, vehicle OBC rating, phase capability, thermal conditions and battery acceptance.

### DC charging

1. The external DC EVSE performs the principal grid-side AC-to-DC conversion.
2. The vehicle and DC EVSE establish the applicable communication and safety conditions.
3. The vehicle requests/accepts charging within the limits communicated by its battery and vehicle control systems.
4. The vehicle's DC charging path connects the external DC supply to the battery-side system according to the OEM architecture.

The OBC's AC conversion stage is not the principal conversion path during DC charging. Do not assume the exact contactor, measurement or switching topology from a generic diagram.

## 3. Charging communication — standards and boundaries

- **IEC 61851 family:** conductive EV supply equipment and charging-system requirements, including general charging control and safety functions.
- **ISO 15118 family:** communication between the electric vehicle and EVSE. ISO 15118-20:2022 specifies EV–EVSE communication and application messages for power transfer, including bidirectional power-transfer messages and EVCC/SECC communication.
- **SAE J1772 / regional connector standards:** connector and charging-interface requirements applicable in relevant markets.
- **OEM implementation:** vehicle-specific control units, DTCs, parameter definitions, state machines and diagnostic procedures.

ISO 15118 is not a general standard for internal ECU-to-ECU communication throughout the vehicle. It concerns EV-to-EVSE communication. The existence of a standard does not mean every vehicle/charger pair implements every optional feature or protocol generation.

**Current regulatory context (checked 17 December 2026):** Commission Delegated Regulation (EU) 2025/656 amends the EU Alternative Fuels Infrastructure Regulation. For publicly accessible AC/DC recharging points, the listed EN ISO 15118-1 to -5 requirements apply to points installed or renovated from 8 January 2026; EN ISO 15118-20:2022 is specified for points installed or renovated from 1 January 2027. The Regulation also specifies requirements for certain private Mode 2, Mode 3 and Mode 4 recharging points from 1 January 2027. These are EU interoperability provisions with defined scope and transition dates. They are not a blanket statement of UK law, do not make every existing charger ISO 15118-20 capable, and do not prove that a particular vehicle/EVSE pair supports every optional feature. Check the applicable legal text and jurisdiction before making a compliance claim.

## 4. Charging session stages — conceptual only

1. **Connection and detection:** connector is inserted and the vehicle/EVSE detects the connection.
2. **Locking and safety checks:** where fitted, connector locking and relevant electrical safety checks are completed.
3. **Communication and authorisation:** applicable signalling/digital communication and payment/authorisation steps take place.
4. **Readiness and limit exchange:** vehicle and EVSE establish operating limits and permitted charging conditions.
5. **Energy transfer:** charging begins within the permitted current, voltage, power and temperature limits.
6. **Monitoring and adjustment:** charging power can change with SoC, battery temperature, EVSE capability and vehicle control requests.
7. **Stop and release:** charging ends through the applicable controlled sequence and connector release process.

This is a high-level model. Do not use it to operate, disconnect or test a live charging system.

## 5. Symptom-led diagnostic branches

### A. Vehicle will not start an AC charging session

Capture:
- exact vehicle, OBC variant and charge inlet type;
- EVSE make/model, AC supply type and session log;
- connector/lock status and vehicle charge-port messages;
- OBC, BMS, VCU and charge-control DTCs;
- vehicle-reported AC availability, requested/actual current and charging state where supported;
- ambient/battery temperatures and SoC.

Hypotheses to separate:
- EVSE/supply or cable issue;
- connector detection, locking or inlet issue;
- pilot/proximity or communication issue;
- OBC or AC-side protection/sensing issue;
- BMS charge permission/limit;
- LV supply, wake-up or software/control issue.

### B. Vehicle accepts AC but refuses DC rapid charging

Capture:
- DC EVSE session report and exact stop/failure stage;
- vehicle charge request, permitted limits and reported charging state;
- BMS temperature, SoC and charge-power limit;
- DC inlet/lock and communication status;
- relevant battery, charge-control, VCU and HV distribution DTCs.

Hypotheses to separate:
- charger compatibility, EVSE fault or session communication;
- vehicle inlet/connector/lock issue;
- battery temperature or charge-acceptance limit;
- vehicle-side DC charging path or switching issue;
- authorisation, software or communication fault.

### C. Vehicle accepts DC but refuses AC

Prioritise evidence relating to:
- AC supply/EVSE and cable;
- AC inlet contacts and detection;
- OBC status and thermal condition;
- vehicle AC charge limit and phase availability;
- charge control, LV supply and DTC context.

Do not replace the OBC until the external supply, inlet, communication, control and OEM-directed checks have been assessed.

### D. Charging begins and stops

Correlate the stop time with:
- EVSE event and session logs;
- vehicle-reported charge state and stop reason;
- BMS charge limits and temperature;
- connector/inlet temperature data where available;
- communication state and DTC occurrence timestamps;
- supply interruption or EVSE derating.

A session stopping at a similar SoC or temperature can be a controlled limit, a charger constraint or a fault. Repeated timing is useful evidence, not a diagnosis by itself.

### E. Charging power is lower than expected

Compare the actual session with the correct constraints:
- EVSE rated power and current sharing;
- supply and cable capability;
- vehicle's AC OBC rating or DC maximum acceptance;
- battery SoC and temperature;
- battery charge-power limit;
- thermal conditioning and other vehicle loads;
- charging curve for the exact model/variant.

Peak advertised charging power is not a constant rate throughout the session. Do not compare vehicles using a single peak figure without SoC, temperature and test conditions.

## 6. Charging data capture sheet

| Field | Record |
|---|---|
| Vehicle | VIN, model year, variant, market, battery/charging specification |
| EVSE | Manufacturer, model, rated output, connector, firmware/network where available |
| Supply | AC/DC, phase and rated supply information where known |
| Session | Date/time, start/end SoC, duration, energy delivered, peak/average power |
| Conditions | Ambient temperature, battery temperature where available, preconditioning state |
| Vehicle data | Charge state, requested/actual power, BMS limits, inlet/lock status, DTCs |
| EVSE data | Event log, fault/stop reason, communication stage, derating/interruption |
| Reproduction | Exact steps and conditions, repeatability, known-good comparison if appropriate |
| Outcome | Confirmed cause, repair, post-repair validation and remaining uncertainty |

## 7. Avoid common diagnostic errors

- Do not assume a failed public charger means a vehicle fault.
- Do not assume a vehicle that DC charges correctly must have a healthy OBC; DC charging does not use the OBC's AC conversion stage as the principal converter.
- Do not assume an AC charging failure proves the OBC is defective.
- Do not assume low DC charging power proves battery degradation.
- Do not interpret EVSE communication as proof of internal vehicle CAN health.
- Do not treat ISO 15118 as the standard for all internal vehicle networks.
- Do not use generic connector pinouts or probe instructions.
- Do not clear DTCs or erase session evidence before recording it.

## 8. Safety and competence boundary

Charging connectors and external EVSE equipment can involve hazardous electrical energy. Vehicle-side HV components and internal charging paths remain within the vehicle's HV safety system. This module does not provide installation, live testing, isolation, prove-dead, connector probing, contactor operation or repair instructions.

For vehicle-side HV work, use the exact OEM service information, approved equipment, workplace risk controls and appropriately trained/authorised personnel. For EVSE installation or repair, use competent personnel and the relevant electrical installation and equipment requirements.

## 9. Source register

- **S1 — ISO 15118-20:2022, official ISO abstract:** EV–EVSE communication, EVCC/SECC, application messages and bidirectional power transfer. https://www.iso.org/standard/77845.html
- **S2 — UNECE GRPE document, section on EV–EVSE charging communication standards:** overview of AC signalling and DC charging communication standards. https://unece.org/sites/default/files/2026-10/GRPE-95-12e.pdf
- **S3 — EU Delegated Regulation 2025/656:** charging-point interoperability standards and specified application dates in EU context. https://eur-lex.europa.eu/eli/reg_del/2025/656/oj/eng
- **S4 — HSE: Electric and hybrid vehicles:** UK workplace safety guidance. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S5 — APC UK: Power electronics onboard electric vehicles:** OBC, inverter and DC-DC roles. https://www.apcuk.co.uk/wp-content/uploads/2023/02/Power-Electronics-Value-Chain-Insight-report.pdf

## 11. Synthetic session comparison — AC versus DC

**Training exercise only:** the vehicle, EVSE records and values below are invented. They are not specifications, expected charging rates or diagnostic limits for any production vehicle.

| Evidence item | AC session A | DC session B |
|---|---:|---:|
| Starting SoC | 38% | 41% |
| Ambient temperature | 12 °C | 11 °C |
| Battery temperature reported by vehicle | 14 °C | 13 °C |
| EVSE-reported available power | 7.0 kW | 100 kW |
| Vehicle-reported permitted charge power | 6.6 kW | 48 kW |
| Observed session power after initial ramp | 6.2 kW | 46 kW |
| Session outcome | Completes | Completes |
| Relevant DTCs in this example | None recorded | None recorded |

### Interpretation

1. Both sessions complete; neither record alone indicates a fault.
2. In each session, observed power is below the EVSE's available power and close to the vehicle-reported permitted value.
3. The DC session demonstrates why EVSE rating must not be mistaken for the vehicle's instantaneous acceptance limit.
4. The two sessions began at different SoC and battery temperature, so they are not a controlled comparison of AC and DC capability.
5. No conclusion about battery health, OBC condition or thermal-system performance is justified from these values alone.

### Learner task

Identify the next three data items needed to explain the DC permitted-power value. A strong answer would seek the exact vehicle's BMS charge limit definition, temperature-conditioning state and the relevant OEM charging curve/conditions. Do not invent a universal temperature or SoC threshold.

**Teaching point:** session power is the result of interacting EVSE, vehicle, battery and environmental constraints. A low value is a symptom to explain, not a component diagnosis.

## 12. QA and release status

**Checks performed during drafting**

- AC and DC energy-conversion paths are distinguished.
- OBC role is not incorrectly assigned to the DC rapid charger path.
- EV-to-EVSE communication is distinguished from internal vehicle networking.
- The session stages are clearly marked conceptual.
- Diagnostic branches begin with vehicle and EVSE evidence, not premature component replacement.
- Battery limits, SoC, temperature, session logs and charge power are included as context.
- EU regulatory dates are not represented as UK legal requirements.
- The AC/DC comparison is explicitly labelled as synthetic training data, not an OEM limit or expected charging-rate reference.
- No generic live charging, HV isolation, probing or repair sequence is supplied.

**Outstanding before customer publication**

- Verify charging-system test details against OEM procedures for selected vehicle examples.
- Add an interactive fault-path selector that asks for AC/DC, symptom and session stage without implying a component verdict.
- Independently review all charging safety and regulatory statements before release.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
