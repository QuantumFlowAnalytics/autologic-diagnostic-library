# 10 — Symptom-led BEV diagnostic pathway design

**Status:** Training module — development draft  
**Scope:** Organising the first diagnostic questions and evidence capture for common BEV symptoms. This is a reasoning aid, not an OEM decision tree, component verdict or instruction for HV work.

## 1. Purpose

A symptom-led pathway helps a technician decide what evidence to preserve and which system relationships to investigate first. It must not jump from a customer complaint to a component replacement.

The pathway starts with vehicle identity and safety condition, then separates the complaint into a system domain. Every branch ends with an evidence request or OEM-directed next step, not an automatic parts recommendation.

## 2. Universal entry checks

Before selecting a fault pathway:

1. Record VIN, model year, market, variant, battery/drive configuration and software level where available.
2. Record the customer's exact description, warning messages, operating conditions and whether the symptom is repeatable.
3. Check for collision damage, water ingress, battery damage, overheating, smoke, unusual odour, venting or other signs of an unstable vehicle. Stop and escalate under site emergency procedures if present.
4. Preserve a complete pre-clear scan, ECU identities, DTC status, timestamps and available event/freeze-frame data.
5. Establish low-voltage battery and supply condition using the vehicle manufacturer's procedure.
6. Confirm the diagnostic tool's exact vehicle/ECU coverage and data definitions.
7. Establish whether the next action is non-HV observation or work requiring specific HV competence and authorisation.

## 3. Symptom pathway A — no READY / vehicle will not enter drive-ready state

**Initial evidence**
- Full vehicle scan and missing-ECU list.
- 12 V battery condition and supply stability.
- Wake-up state and relevant gateway/VCU status.
- BMS permission/status and reported battery limits where accessible.
- Interlock, contactor/pre-charge and isolation-monitor status where exposed through approved diagnostics.

**Reasoning domains**
- Low-voltage supply or wake-up.
- ECU communication/gateway.
- Battery management permission or protective state.
- Vehicle-specific HV distribution/control.
- Inverter/drive enable.
- Brake, selector or other vehicle interlocks.
- Software/configuration.

**Next action:** follow the exact OEM READY-state diagnostic plan. Do not infer a failed traction battery or contactor from a no-READY symptom alone.

## 4. Symptom pathway B — charging concern

First identify the charging mode: AC, DC or both. Record EVSE identity, session log, charge-port state, start/stop SoC, duration, power profile, temperatures and vehicle DTCs.

- **AC only fails:** investigate supply/EVSE, inlet detection/locking, AC signalling/communication, OBC and vehicle charge permission.
- **DC only fails:** investigate EVSE session/communication, DC inlet/lock, BMS charge permission/limits, thermal conditions and vehicle-side DC path.
- **Both fail:** consider shared vehicle charge permission, LV supply/wake-up, inlet/control, BMS, communication or external supply/authorisation.
- **Power is low:** compare EVSE capability, vehicle limit, SoC, temperature, charge curve and actual session data before concluding degradation.

**Next action:** compare the EVSE record with vehicle-reported status and use the exact OEM charging-system test plan.

## 5. Symptom pathway C — reduced propulsion / reduced regeneration

Capture requested versus permitted/actual torque, BMS charge/discharge limits, motor/inverter status, temperature channels, speed, SoC, brake blending/traction context and DTC timing where supported.

- Reduced propulsion: determine whether battery permission, thermal derating, inverter/motor control, vehicle strategy or mechanical drivetrain is limiting output.
- Reduced regeneration: consider battery charge acceptance, SoC, temperature, stability/traction control, brake blending, inverter/motor state and protective modes.

**Next action:** establish which controller is imposing the limit and why, using OEM data definitions. A reduced torque value is not itself a component failure.

## 6. Symptom pathway D — low-voltage battery repeatedly discharged

Capture battery test results, charge state, DC-DC state, vehicle wake/sleep history, event logs and current measurements only where the OEM procedure and technician competence permit.

Consider:
- low-capacity or damaged LV battery;
- DC-DC operation or enable conditions;
- wiring, grounds and connections;
- vehicle not entering expected sleep state;
- wake-up events or parasitic loads;
- network/gateway behaviour;
- recent repair, accessory installation or software change.

**Next action:** use the OEM battery and sleep-current diagnostic process. A discharged LV battery does not prove the DC-DC converter has failed.

## 7. Symptom pathway E — multiple communication DTCs

Group DTCs by ECU, timestamp, network domain and whether they are primary or secondary. Compare missing ECUs with responding ECUs that report lost messages. Establish LV supply and gateway state before replacing modules.

**Next action:** identify the network layer at which failure is demonstrated — supply, physical network, gateway/transport, diagnostic session or OEM data definition — and use the correct OEM network test plan.

## 8. Symptom pathway F — thermal warning / performance derating

Capture ambient conditions, soak time, pack/inverter/motor/coolant temperatures, thermal commands and reported feedback, BMS power limits, recent charging/driving history and DTC timestamps.

Separate:
- actual thermal condition;
- sensor plausibility;
- coolant circulation/control;
- refrigerant/heat-pump operation;
- thermal strategy and derating;
- unrelated electrical or mechanical faults.

**Next action:** obtain the exact thermal circuit and OEM test procedure. A pump command is not proof of coolant flow; a displayed sensor value is not necessarily the hottest internal component temperature.

## 9. Diagnostic pathway quality rules

A good pathway must:
- start with the customer's actual symptom;
- capture pre-clear evidence;
- identify shared dependencies before condemning a component;
- separate generic from OEM-specific data;
- include alternative hypotheses;
- state what cannot yet be concluded;
- end with a discriminating, safe, OEM-directed next action;
- preserve a clear boundary between diagnostic reasoning and HV work competence.

## 10. QA and release status

**Checks performed during drafting**

- Six common symptom domains are covered.
- No pathway automatically names a failed component.
- LV supply and complete scan evidence are treated as foundational checks.
- AC and DC charging paths remain separate.
- Torque/regen limits are treated as coordinated system behaviour.
- No generic HV isolation, probing, pack opening or repair procedure is supplied.

**Outstanding before customer publication**

- Independently review pathways against selected OEM service information.
- Build interactive symptom selector with transparent rationale and no automated component verdict.
- Usability test with technicians and review accessibility.
- Confirm all safety and competence statements against current UK guidance.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
