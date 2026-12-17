# 06 — Traction inverter, motor and drivetrain diagnosis

**Status:** Engineering learning module — draft for technical review  
**Scope:** Functional diagnosis of BEV traction power electronics, electric machines and reduction drives. Vehicle topology and test methods vary. This is not an HV isolation, live measurement, inverter opening or repair procedure.

## Illustrated traction powerflow and drivetrain

![Functional diagram tracing battery DC through inverter, motor, reduction gear, differential and driven wheels, including regenerative energy return](assets/bev-traction-drivetrain-powerflow.svg)

**How to read this plate:** orange identifies the HV electrical supply to the inverter; blue identifies the mechanical torque path and the conceptual regenerative return. The inverter controls electrical power to and from the traction machine. The reduction gear changes speed/torque relationship, while the differential distributes torque to the driven half-shafts where that architecture is used.

**Diagnostic lesson:** distinguish an electrical power-conversion issue from a motor feedback/control issue and from a mechanical driveline issue. Correlate requested and permitted torque, inverter state, motor speed/position, thermal data, vehicle speed, noise/vibration conditions and BMS power limits. The diagram is functional, not a universal physical layout.

## 1. Functional relationship

The traction inverter controls electrical power between the HV DC system and the traction machine. During propulsion it supplies controlled electrical power to produce torque. During regenerative operation it manages the return of electrical energy towards the HV system, within battery and vehicle limits.

The inverter, motor and reduction gear may be separate assemblies or integrated into one electric drive unit (EDU). A generic diagram cannot identify exact component location, connector or test point.

## 2. Inverter fundamentals

Typical functional elements may include:
- DC input and DC-link energy storage;
- switching power semiconductor modules;
- gate-drive and control electronics;
- phase-current measurement;
- voltage and temperature sensing;
- motor position/speed feedback interface;
- cooling plate or coolant connections;
- low-voltage power and communication interfaces.

Modern designs may use silicon, silicon-carbide (SiC) or other power semiconductor technologies. Semiconductor choice, switching strategy, voltage class and internal construction are manufacturer-specific.

**Diagnostic implication:** a power-electronics DTC may arise from supply conditions, temperature, sensor plausibility, control communication, motor/load conditions or an internal power-stage issue. A DTC description is a starting point, not proof that the inverter itself has failed.

## 3. Motor topology and feedback

BEVs use different traction machine designs, including permanent-magnet synchronous and induction/asynchronous machines, among other variants. The control strategy and feedback arrangements depend on the motor and inverter design.

Possible feedback and monitoring channels include:
- resolver or encoder position/speed;
- rotor/stator or winding temperature;
- phase-current measurement;
- torque request and estimated/actual torque;
- speed and direction;
- inverter temperature and DC-link state.

Do not assume a resolver is fitted to every machine or that a parameter named “motor position” has the same definition across manufacturers.

## 4. Regeneration and torque coordination

During regenerative braking, the traction machine operates as a generator and the inverter manages electrical energy return. Available regeneration may be limited by:
- battery charge-power acceptance;
- SoC and cell voltage;
- battery temperature;
- motor/inverter temperature;
- traction/stability conditions;
- brake blending and vehicle control strategy;
- faults or protective modes.

A customer report of reduced regeneration therefore needs battery, brake, thermal, motor and vehicle-control evidence—not just an inverter scan.

## 5. Symptom-led diagnostic branches

### A. No propulsion / no torque

Capture:
- full vehicle scan and ECU identities;
- READY and drive-enable state;
- LV supply stability;
- BMS discharge-power limit;
- inverter enable/status and DTC context;
- motor speed/position feedback where exposed;
- interlock, thermal and network status.

Consider LV/wake-up, battery permission, HV distribution, interlock, inverter control, motor feedback, software and mechanical driveline hypotheses. Use the exact OEM diagnostic sequence.

### B. Reduced power / torque limitation

Capture requested versus permitted torque/power, BMS power limits, inverter/motor temperatures, cooling status, DTC timestamps, speed/load and ambient conditions. Determine whether the limit is battery-led, thermal-led, inverter-led, motor-feedback-led or vehicle-strategy-led.

### C. Inverter or motor over-temperature warning

Compare all available temperature channels, ambient conditions, cooling requests and reported response. Consider coolant level/flow only using the correct vehicle-specific procedure, pump/valve control, heat exchanger performance, sensor plausibility, load history and thermal derating.

### D. Motor speed/position plausibility fault

Record exact DTC and ECU, motor speed/position channels, vehicle speed relationship, operating conditions, LV supply and wiring/connector evidence from OEM documentation. Do not assume the feedback device type or apply a generic resistance/voltage test.

### E. Whine, vibration or drive-unit noise

Correlate noise with vehicle speed, motor speed, torque direction, acceleration/coast, regeneration and temperature. Distinguish electromagnetic noise, gear mesh, bearings, tyres, driveshafts and mounts. A sound that follows motor speed is a clue, not a conclusive diagnosis.

## 6. Diagnostic evidence matrix

| Evidence | Why it matters | Caution |
|---|---|---|
| BMS discharge-power limit | Establishes whether battery permission constrains torque | A low limit may be a normal response to conditions |
| Requested vs actual torque | Helps locate where demand is being limited | Definitions and scaling are OEM-specific |
| Inverter status and DTC context | Indicates enable, protection or reported fault state | DTC text alone does not identify failed hardware |
| Motor speed/position | Supports feedback plausibility assessment | Sensor architecture and data definitions vary |
| Temperature channels | Helps identify thermal derating or sensor disagreement | Sensor location and lag matter |
| Cooling command/feedback | Helps compare requested and achieved cooling | A command does not prove physical coolant flow |
| Network and LV status | Finds shared supply/wake-up/communication causes | Multiple ECU DTCs may have one upstream cause |

## 7. Evidence-led workflow

1. Identify exact vehicle, EDU variant, inverter/motor type and software level.
2. Assess vehicle condition and HV safety boundary; stop if damage or instability is suspected.
3. Preserve full pre-clear scan and customer symptom details.
4. Establish LV supply, grounds and wake-up state using OEM procedures.
5. Confirm BMS power permission and relevant battery conditions.
6. Capture inverter enable/status, temperatures and exact DTC data.
7. Capture motor feedback and torque/speed values with operating conditions.
8. Review thermal and communication dependencies.
9. Separate electrical, control, thermal and mechanical hypotheses.
10. Use OEM guided diagnosis and approved tests within competence.
11. Confirm the fault with repeatable evidence and consider alternatives.
12. Complete OEM post-repair validation and document remaining uncertainty.

## 8. Safety and competence boundary

The HSE states that EV designs vary, components can retain dangerous voltage after switch-off/isolation, and HV systems require vehicle-specific isolation and proving-dead controls before work. Some motors or vehicles may move unexpectedly due to magnetic forces. This module therefore contains no generic HV probing, inverter opening, capacitor discharge, motor phase testing, isolation or prove-dead sequence.

Only appropriately trained and authorised personnel should undertake HV tasks using the exact OEM procedure, suitable equipment and workplace controls.

## 9. Source register

- **S1 — NHTSA: Electric and Hybrid Vehicles:** describes battery DC, inverter conversion, motor/generator energy flow and DC-DC function. https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles
- **S2 — US DOE: Power Electronics Research and Development:** inverter function and power-electronics roles in electric drive vehicles. https://www.energy.gov/cmei/vehicles/power-electronics-research-and-development
- **S3 — Nature Reviews Electrical Engineering (2024): Industry perspective on power electronics for electric vehicles:** Si/SiC/GaN device technology and system-level design trade-offs. https://www.nature.com/articles/s44287-024-00055-4
- **S4 — US DOE: Vehicle-Grid Integration Assessment Report (January 2025):** inverter, motor, regenerative braking and thermal-system context. https://www.energy.gov/sites/default/files/2025-01/Vehicle_Grid_Integration_Asseessment_Report_01162025.pdf
- **S5 — HSE: Electric and hybrid vehicles:** UK workplace safety and HV work boundaries. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S6 — ISO 14229-1:2026:** diagnostic communication services for reading vehicle identification, real-time data and diagnostic information, among other functions; it does not define every OEM implementation. https://www.iso.org/standard/87962.html
- **S7 — Feida Chen et al., “Power-Dense Integrated Motor Drive Using a WBG-Enabled Current-Source Inverter for EV Traction Applications”, *IEEE Transactions on Transportation Electrification*, 12(1), 542–555 (2026), DOI: 10.1109/TTE.2025.3617908:** peer-reviewed research on one integrated motor-drive/current-source-inverter design, including power switches, passive components, control and cooling, evaluated using simulation and experimental results. It is a particular research architecture and must not be treated as a description of all production EV inverters or as a service procedure. https://doi.org/10.1109/TTE.2025.3617908

## 10. Synthetic torque-limit trace — locating the controlling constraint

**Training exercise only:** all values and signals are invented. They are not OEM scaling, torque limits, performance specifications or pass/fail thresholds.

| Capture | Driver torque request (normalised) | Vehicle permitted torque (normalised) | Inverter-reported actual torque (normalised) | BMS discharge-power state | Inverter temperature status |
|---|---:|---:|---:|---|---|
| A — initial READY | 0.20 | 0.20 | 0.19 | No additional limit reported | No limit reported |
| B — acceleration request | 0.85 | 0.48 | 0.47 | Reduced discharge permission reported | No limit reported |
| C — steady load | 0.60 | 0.48 | 0.48 | Reduced discharge permission remains | No limit reported |
| D — after operating condition changes | 0.60 | 0.60 | 0.59 | Previous restriction no longer reported | No limit reported |

*Normalised values are dimensionless teaching values, not Nm, kW, percentages or real ECU data.*

### Interpretation

- At B and C, actual torque closely follows the permitted value rather than the higher driver request.
- The BMS restriction is correlated with the reduced permitted torque; this supports a battery-led constraint hypothesis in this synthetic scenario.
- The trace does not establish why the BMS reduced discharge permission. Temperature, SoC, cell voltage, current, faults and vehicle strategy remain possible contributors.
- The close tracking between permitted and actual torque makes an inverter inability to deliver the permitted request less strongly supported by this particular trace, but it does not prove the inverter is fault-free.
- Capture D shows the restriction is no longer reported; without controlled conditions and OEM definitions, it does not prove a repair or identify the reason the limit changed.

### Learner task

State what is observed, what is inferred and what remains unproven. Then list the BMS and vehicle-context channels required to investigate the origin of the power limit.

**Teaching point:** trace the torque request through vehicle permission to inverter-reported delivery. Do not jump directly from reduced acceleration to an inverter verdict.

## 11. QA and release status

**Checks performed during drafting**

- Inverter, motor and reduction-drive functions are distinguished.
- Regenerative braking limits are treated as multi-system dependencies.
- Motor topology and position feedback are not assumed universal.
- Diagnostic evidence separates battery limits, inverter state, motor feedback, thermal conditions and mechanical noise.
- No generic HV test, inverter opening, capacitor discharge or motor phase test is supplied.
- ISO 14229 is treated as diagnostic communication services, not a complete OEM diagnostic database.
- The torque-limit trace is explicitly labelled as synthetic, dimensionless training data rather than OEM scaling or a pass/fail threshold.

**Outstanding before customer publication**

- Add selected OEM architecture examples with traceable, permitted service information.
- Convert the reviewed synthetic torque-limit trace into an interactive diagnostic exercise.
- Add original, labelled inverter/motor/EDU cutaway illustrations with careful identification of integrated assemblies.
- Independently review any detailed test instructions against exact OEM procedures.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
