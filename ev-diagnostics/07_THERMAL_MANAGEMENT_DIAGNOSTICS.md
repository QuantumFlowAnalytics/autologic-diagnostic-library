# 07 — BEV thermal management diagnosis

**Status:** Engineering learning module — draft for technical review  
**Scope:** Functional thermal management of traction batteries, power electronics, electric machines and cabin systems in BEVs. Circuit layout, refrigerant, coolant, control strategy and service procedures vary by manufacturer.

## Illustrated thermal-management architecture

![BEV side cutaway showing thermal-management components in approximate installed vehicle locations](assets/bev-thermal-management-circuits.svg)

**How to read this plate:** the side cutaway places representative thermal components in vehicle context: front heat exchanger, coolant reservoir, pump/valve, battery cooling interface, chiller/heat exchanger, cabin HVAC and drive-unit cooling interface. The coloured paths show conceptual relationships only, not real hose routing or a universal coolant/refrigerant circuit. Some vehicles use multiple independent loops; others use valves, chillers or heat-pump arrangements to couple functions.

**Diagnostic lesson:** identify the active circuit and operating mode before interpreting temperatures. Compare sensor trends, ambient conditions, load history, pump/valve requests and available feedback. A commanded pump or valve does not prove physical flow; one temperature sensor outside the expected pattern may indicate a sensor/data issue or a genuine local thermal condition.

## 1. Why thermal management matters

A BEV's thermal system supports more than cabin comfort. Battery, inverter, motor, onboard charger and other power-electronic components operate within manufacturer-defined temperature ranges. Thermal control can influence:
- available battery charge and discharge power;
- DC rapid-charging performance;
- propulsion power and regenerative braking;
- component protection and durability;
- cabin heating/cooling energy consumption and driving range.

The US Department of Energy's vehicle-grid assessment describes thermal management as maintaining operating temperatures for the battery, motor and power electronics. Recent review literature also identifies multiple subsystem architectures and increasingly integrated thermal-management strategies. Neither source defines a universal vehicle layout or test threshold.

## 2. Common thermal-system elements

Depending on the vehicle, a thermal architecture may include:
- electric coolant pumps;
- electrically controlled valves and manifolds;
- radiators and low-temperature heat exchangers;
- refrigerant compressor and refrigerant circuit;
- chiller interfaces between refrigerant and coolant;
- electric coolant heaters or high-voltage PTC heaters;
- heat-pump arrangements;
- battery, motor and inverter coolant circuits;
- temperature, pressure and flow sensors;
- control modules and software strategies.

Some vehicles use separate loops; others connect or reconfigure circuits using valves and shared heat exchangers. A heat pump may move energy between cabin, ambient air, battery and powertrain systems. Do not assume that two visually similar models use the same circuit.

## 3. Temperature data — what the numbers mean

A displayed temperature is meaningful only when the sensor location, source ECU, units, scaling, update rate and operating condition are understood.

Record:
- exact parameter label and ECU;
- sensor location/description from OEM information;
- ambient temperature and vehicle soak history;
- battery, inverter, motor and coolant temperatures available;
- commanded pump/valve/compressor/heater states;
- reported feedback and fault status;
- charge/drive/load history and elapsed time.

A temperature sensor may be remote from the hottest internal point. Thermal lag means the reading may not immediately track a changing load. A commanded pump state does not prove that coolant is physically flowing.

## 4. Thermal fault categories

### A. Temperature sensor plausibility

Evidence may include one reading that differs materially from neighbouring sensors, an implausible cold-soak value, a value that does not respond as expected, or a reading that conflicts with other system data.

Possible causes include sensor element, wiring/connector, reference/ground, data communication, calibration or a real local temperature difference. Use the OEM sensor definition and test plan.

### B. Coolant circulation / pump performance

Potential evidence includes pump command, reported speed/current where supported, temperature response, flow data where the vehicle provides it, DTCs and thermal derating.

Do not infer flow from a pump command or audible operation alone. Do not open, bleed, pressure-test or alter a coolant circuit using generic instructions; identify whether it is connected to HV components and follow the OEM procedure.

### C. Valve / circuit-routing behaviour

Electronically controlled valves can route coolant through different circuits depending on operating mode. A valve command that appears inconsistent with temperatures may be due to sensor error, control strategy, actuator fault, mechanical sticking or an incorrect assumption about the circuit.

Obtain the exact circuit diagram and operating-state description before diagnosis.

### D. Refrigerant / heat-pump system

Cabin HVAC and battery/powertrain thermal functions may share refrigerant components or heat exchangers. A refrigerant-side fault can affect cabin comfort and, on some architectures, battery conditioning or charging performance.

Refrigerant work requires the appropriate legal competence, equipment and vehicle-specific procedure. Do not infer a refrigerant charge fault from a single temperature or pressure value.

### E. Thermal derating

Reduced power or charging rate may be a deliberate protection response. Correlate the onset and recovery with battery, inverter, motor and coolant temperatures, ambient conditions, BMS power limits, thermal commands and DTC timing.

## 5. Symptom-to-evidence matrix

| Symptom | Evidence to capture | Competing hypotheses |
|---|---|---|
| DC charging slows or stops | Battery temperatures, BMS charge limit, EVSE session, thermal commands/status | Normal charge curve, battery conditioning, coolant circulation, sensor plausibility, EVSE derating |
| Reduced propulsion when hot | Inverter/motor temperatures, BMS power limit, torque request/actual, cooling status | Thermal protection, sensor fault, cooling performance, battery limit, unrelated drivetrain issue |
| Cabin heat poor | HVAC DTCs, requested/actual cabin temperature, compressor/heater status, ambient and coolant data | Refrigerant circuit, heat pump, heater, valve routing, sensor/control issue |
| Battery temperature warning | All pack temperature channels, ambient, charge/load history, thermal system status | Actual thermal event, sensor fault, circulation issue, control fault |
| Cooling fan/pump runs continuously | Command/status, temperature channels, DTCs, vehicle sleep/wake state | Legitimate post-run cooling, thermal demand, sensor plausibility, relay/control issue |
| Range reduction in cold weather | Ambient, battery temperature, preconditioning, HVAC energy and route/load | Expected cold-weather energy use, battery conditioning, HVAC fault, tyre/route/load factors |

## 6. Diagnostic workflow

1. Identify exact vehicle, battery/powertrain variant and thermal architecture.
2. Check for visible damage, leaks, impact history or signs of battery thermal instability; stop and escalate if unsafe.
3. Preserve complete scan and customer conditions before clearing codes.
4. Record ambient temperature, soak time, SoC, recent charging and driving history.
5. Capture relevant temperature channels and identify sensor locations from OEM data.
6. Record commanded and reported pump, valve, compressor, heater and fan states where available.
7. Compare response over time rather than relying on one snapshot.
8. Check the exact OEM coolant/refrigerant circuit and control strategy.
9. Separate sensor, electrical, control, circulation, heat-exchanger and refrigerant hypotheses.
10. Use OEM procedures and appropriately competent personnel for physical service work.
11. Confirm repair through the OEM validation process under stated conditions.
12. Record residual limitations and any unavailable measurements.

## 7. Safety and service boundary

Thermal circuits may interact with HV components, electrically driven compressors, PTC heaters and high-voltage coolant heaters. Refrigerant systems have separate pressure and handling hazards. Battery thermal events can present serious fire and re-ignition risks.

This module does not provide coolant bleeding, refrigerant recovery/charging, HV heater testing, battery cooling-plate removal, live testing, isolation or emergency response instructions. Use exact OEM procedures and the required training, authorisation, tools and site emergency arrangements.

HSE guidance notes the high energy stored in EV batteries, design variation and hazards associated with damaged vehicles and retained electrical energy. Thermal warnings or signs of battery instability must not be treated as routine HVAC faults.

## 8. Source register

- **S1 — US DOE: Vehicle-Grid Integration Assessment Report (January 2025):** vehicle thermal management and temperature requirements for battery, motor and power electronics. https://www.energy.gov/sites/default/files/2025-01/Vehicle_Grid_Integration_Asseessment_Report_01162025.pdf
- **S2 — Gao et al., Journal of Energy Storage (20 March 2026): A comprehensive review of thermal management for electric vehicles:** subsystem technologies, integrated architectures and advanced controls. https://www.sciencedirect.com/science/article/pii/S2352152X25049771
- **S3 — NHTSA: Electric and Hybrid Vehicles:** battery temperature management and safety context. https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles
- **S4 — HSE: Electric and hybrid vehicles:** UK workplace safety and damaged-vehicle considerations. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm

## 9. QA and release status

**Checks performed during drafting**

- Battery, power-electronics, motor and cabin thermal functions are distinguished.
- Multiple thermal architectures are acknowledged.
- Sensor readings are tied to location, source, conditions and response over time.
- Commanded pump/valve state is not equated with proven physical flow.
- Thermal derating is treated as a multi-system operating response.
- Refrigerant and HV thermal component work are assigned separate competence boundaries.
- No generic coolant, refrigerant, HV or battery service procedure is supplied.

**Outstanding before customer publication**

- Add original architecture diagrams for separate-loop and integrated-loop examples, explicitly labelled as generic.
- Verify the existing Section 10 synthetic thermal trend exercise, its interpretation limits and its cross-reference to the Module 13 learning route and visualiser.
- Verify selected vehicle-specific examples against permitted OEM documentation.
- Technical review of all thermal safety statements and scope boundaries.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**


## 10. Synthetic thermal trend exercise — sensor divergence or real local condition?

**Training exercise only:** the following temperatures and timestamps are invented. They are not OEM thresholds, sensor tolerances or evidence of a safe operating range.

| Elapsed time | Pack sensor A | Pack sensor B | Pack sensor C | Thermal controller request | Reported pump feedback |
|---|---:|---:|---:|---|---|
| 00 min | 21 °C | 21 °C | 22 °C | Low demand | Available |
| 05 min | 22 °C | 22 °C | 29 °C | Increased cooling request | Available |
| 10 min | 22 °C | 23 °C | 36 °C | Increased cooling request | Available |
| 15 min | 23 °C | 23 °C | 43 °C | Protective thermal state reported | Available |

### Interpretation

1. Sensor C diverges progressively from A and B in this invented trace.
2. The controller's cooling request increases as the reported divergence grows.
3. Reported pump feedback is present, but it does not prove actual coolant flow, correct valve routing or heat transfer.
4. The pattern supports two competing hypotheses: a sensor/channel plausibility fault, or a genuine local thermal condition not represented by the other sensors.
5. The data cannot distinguish those hypotheses without the exact sensor-location map, parameter definitions, event context and OEM-directed diagnostic evidence.

### Learner task

Identify the safest justified conclusion and the next evidence required. Do not call Sensor C defective and do not dismiss the warning as a false reading. A credible battery thermal warning must be managed under the vehicle maker's safety and escalation instructions; do not reproduce an unsafe event for training.

**Teaching point:** a disagreement between sensors is a diagnostic clue, not permission to ignore the highest reported temperature.
