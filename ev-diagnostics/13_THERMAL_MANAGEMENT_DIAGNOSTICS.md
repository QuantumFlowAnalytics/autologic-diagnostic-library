# 13 — BEV thermal architecture and data interpretation

**Status:** Engineering learning module — draft for technical review  
**Scope:** Thermal-system architecture, component relationships and interpretation of control/data evidence in battery-electric vehicles. Module 07 covers the symptom-led diagnostic workflow; this module concentrates on understanding system design and the difference between commanded states, feedback and physical outcomes. Loop arrangement, refrigerant, coolant, valves, pumps, heat exchangers, control logic and component integration vary by manufacturer, platform and model year.

> **Visual reference:** Module 07 contains the vehicle-context thermal illustration. It shows approximate installed locations and conceptual thermal relationships only. It does not identify real hose routing, refrigerant piping, valve positions, service ports, fill/bleed points, electrical connectors or test specifications. Use the exact OEM system diagram before any vehicle work.

## 1. Why thermal management is an EV diagnostic system

A BEV thermal-management strategy can influence battery power availability, charging acceptance, power-electronics and motor temperature, cabin comfort, energy consumption and component durability. The system may transfer heat between subsystems, reject heat to ambient, add heat electrically or use a heat pump. Not every vehicle uses every function or shares a common coolant circuit.

NREL research describes integrated thermal-management concepts combining refrigerant and coolant networks to manage traction components, cabin heating/cooling and waste-heat recovery. That is an example of an architecture family, not a universal design. [S1]

## 2. Main component families

| Component family | Function in the system | Diagnostic evidence to seek |
|---|---|---|
| Coolant pump | Circulates coolant through a designed loop | Command/status, speed feedback where available, current, DTCs, temperature response and OEM flow test |
| Radiator / ambient heat exchanger | Rejects heat to outside air | Fan command/status, airflow obstruction, temperature difference and OEM inspection criteria |
| Chiller | Couples a coolant circuit to refrigerant-side cooling where fitted | Refrigerant/thermal requests, valve states, temperature response and OEM guided test |
| Refrigerant compressor | Moves refrigerant to support cooling or heat-pump operation | Command, speed, pressure/temperature data where exposed, DTCs and exact refrigerant procedure |
| Multi-way valve | Directs coolant or refrigerant flow according to operating mode | Requested/actual position where available, actuator status, temperature response and OEM test |
| Electric heater / PTC | Adds heat to cabin or thermal circuit where fitted | Request, enable state, electrical supply, current/power data and thermal response |
| Heat pump | Transfers heat between sources/sinks to improve thermal efficiency | Operating mode, compressor request, valve states, sensor plausibility and ambient conditions |
| Temperature sensor | Reports temperature at a defined location | Raw/converted value, plausibility against related sensors, wiring and OEM specifications |

The table identifies functional categories only. A displayed command does not prove mechanical movement or heat transfer.

## 3. Thermal architecture is not universal

Common design patterns include:
- separate battery and power-electronics coolant loops;
- shared loops with controlled valves;
- refrigerant-to-coolant chillers;
- heat-pump systems linking cabin and vehicle thermal loads;
- resistive electric heating;
- air-cooled or other specialist battery arrangements.

The same component name can refer to different constructions and control strategies. Confirm the exact vehicle architecture and refrigerant/coolant specification before interpreting data or planning work.

## 4. Reading thermal-system behaviour

### A. Battery temperature-related power limitation

Possible domains:
- genuine battery temperature condition;
- coolant flow or heat-exchanger performance;
- pump, valve or fan operation;
- temperature-sensor plausibility;
- control request or operating strategy;
- ambient temperature, recent driving and charging history.

Evidence chain:
1. Record customer concern, warning, SoC, ambient conditions and vehicle state.
2. Preserve all relevant BMS and thermal-management DTCs and event data.
3. Compare battery temperature channels, noting sensor positions and OEM data definitions.
4. Compare requested and reported thermal operating states.
5. Review pump/valve/fan commands and feedback where supported.
6. Follow OEM tests to establish whether heat transfer and flow are as specified.
7. Separate a confirmed hardware fault from a commanded protective limitation.

### B. Charging power limited by temperature

Charging power may be constrained by battery temperature, SoC, vehicle charge limits, EVSE capability or a combination. Do not label a session “battery fault” from the power curve alone.

Correlate:
- EVSE available power and session events;
- vehicle-reported charge-power limit;
- actual session power;
- battery temperature channels;
- thermal-conditioning status;
- SoC and ambient conditions;
- relevant DTCs and timestamps.

### C. Cabin heating or cooling complaint

Establish whether the vehicle uses a heat pump, resistive heater or another configuration. Compare the customer's description with the selected operating mode, ambient conditions, HVAC requests, actuator states and available temperature/pressure data. Refrigerant diagnosis and servicing require appropriate training, equipment and manufacturer procedures. HSE INDG349 addresses risks associated with R12 and R134a and notes that alternative refrigerants may require additional precautions; it must not be treated as a complete, current procedure for every refrigerant or vehicle. Confirm the refrigerant type and current applicable requirements from authoritative, vehicle-specific information. [S3]

### D. Thermal warning or unusual temperature divergence

Treat a credible thermal warning, suspected battery damage, coolant loss or abnormal heating as a safety issue, not simply a diagnostic exercise. Follow the vehicle maker's emergency instructions and site escalation procedure. Do not continue operation or charging merely to reproduce a fault if the vehicle condition may be unsafe.

## 5. Data interpretation — command, feedback and physical result

A robust diagnosis distinguishes:
- **Request:** what the controller asks a component to do.
- **Command/enable:** the control output or permitted operating state.
- **Feedback:** what a sensor or module reports.
- **Physical result:** whether the expected flow, heat transfer or temperature response actually occurs.

A commanded pump speed is not proof of coolant flow. A valve position report is not proof that the fluid path is open. A temperature sensor reading is not necessarily the temperature at the hottest cell or internal component. Confirm with the appropriate OEM-directed test and independent evidence.

## 6. Safe diagnostic boundary

This learning module does not instruct refrigerant recovery, pressure testing, refrigerant charging, coolant draining/filling, live electrical probing, HV isolation or work inside a battery pack. HSE identifies significant HV, stored-energy and vehicle-specific risks and requires suitable competence and manufacturer information. [S2]

Before physical work:
- identify the exact vehicle and thermal architecture;
- establish refrigerant and coolant types from OEM data;
- identify relevant HV components and cable routes;
- use the appropriate competence, authorisation, equipment and work controls;
- follow OEM procedures for any isolation, discharge, refrigerant or coolant task.

## 7. Source register

- **S1 — NREL / SAE technical paper, Total Thermal Management of Battery Electric Vehicles (2018):** describes integrated thermal-management concepts and heat recovery; research paper, not a vehicle repair procedure. https://www.nrel.gov/docs/fy18osti/71288.pdf
- **S2 — HSE, Electric and hybrid vehicles:** UK motor-repair safety, high-voltage and stored-energy hazards, competence and manufacturer-specific information. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S3 — HSE, Safe working with vehicle air-conditioning systems (INDG349):** refrigerant hazards, training and approved equipment. https://www.hse.gov.uk/pubns/indg349.pdf
- **S4 — US Department of Energy, Integrated Vehicle Thermal Management — Combining Fluid Loops in Electric Drive Vehicles:** illustrative integrated-loop operating modes; not a universal design. https://www.energy.gov/sites/prod/files/2014/03/f13/ape052_rugh_2013_o.pdf

## 8. Linked learning exercise

Use the **Module 07, Section 10 synthetic thermal trend exercise** alongside the **Thermal trend** panel in the EV Diagnostic Data Visualiser. The exercise presents a four-point sensor-divergence trace with a rising controller cooling request and reported pump feedback; the visualiser provides separate uniform, lagging-sensor and divergent-sensor scenarios. Both datasets are invented for learning and do not define OEM thresholds or sensor tolerances. Ask the learner to distinguish observation from inference, identify competing explanations and state what OEM-defined evidence is still required. The two resources are complementary examples, not one shared dataset.

## 9. QA and release status

**Checks performed during drafting**
- The diagram is explicitly labelled conceptual and not a vehicle plumbing schematic.
- The module distinguishes requests, commands, feedback and physical outcomes.
- It avoids universal coolant/refrigerant layouts, temperatures, pressure limits and flow thresholds.
- It does not provide refrigerant service or HV work instructions.
- It separates research architecture examples from OEM repair information.

**Outstanding before customer publication**
- Verify technical claims and diagram labels against selected, permitted OEM service information.
- Verify the Module 07 exercise and visualiser cross-reference during final package QA.
- Confirm source details, edition/date and image provenance in the master source register.
- Independent technical and safety review.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
