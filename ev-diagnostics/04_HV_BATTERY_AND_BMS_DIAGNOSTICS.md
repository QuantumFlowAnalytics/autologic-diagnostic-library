# 04 — HV battery and BMS diagnostic reasoning

**Status:** Engineering learning module — draft for technical review  
**Scope:** Battery-electric vehicle traction batteries and battery management systems. This is diagnostic education, not a battery opening, isolation, prove-dead, live measurement or repair procedure.

## Illustrated battery monitoring and distribution architecture

![Functional view of traction battery cell groups, BMS monitoring, battery junction and vehicle HV distribution](assets/bev-battery-monitoring-distribution.svg)

**Reading the illustration:** the cell-group area represents the energy-storage assembly; the monitoring path represents voltage and temperature acquisition; the BMS/pack controller interprets data and manages limits; the battery junction represents the vehicle-specific switching and protection functions that connect the pack to the HV bus. The diagram deliberately does not specify contactor sequencing, internal wiring, test points or isolation steps.

**Diagnostic lesson:** BMS data is interpreted in context. Record the reported parameter definition, operating state, temperature, current direction, SoC, time history and relevant DTCs. A displayed value or protective limit is evidence to investigate, not proof of a failed cell, module or pack.

## 1. What the BMS is responsible for

A battery management system (BMS) monitors battery conditions and manages operating limits and protective functions. Depending on the vehicle, functions may be distributed across pack controllers, cell-monitoring devices, battery junction units and the vehicle control system.

Typical monitored or calculated information includes:

- cell or cell-group voltage;
- cell/module/pack temperature;
- pack current and voltage;
- state of charge (SoC);
- state of health (SoH);
- allowable charge and discharge power;
- cell balancing status;
- contactor and pre-charge status;
- isolation-monitor or interlock status where implemented and exposed;
- faults, event history and protective operating states.

Not every parameter is available to an aftermarket scan tool. Parameter names, resolution, units, calculation methods and diagnostic access are manufacturer-specific.

## 2. The battery data hierarchy

### Cell, cell group, module and pack

A pack may contain cells arranged in series and parallel groups, modules or a cell-to-pack construction. The physical arrangement is not universal. A scan tool may report individual cell values, group values, module values or only aggregated pack values.

**Interpretation rule:** never label a reported voltage as an individual cell voltage unless the OEM data definition confirms that it is one.

### SoC — state of charge

SoC is an estimate of the battery's present charge state. It is not necessarily a direct measurement of remaining usable energy or range. The estimate depends on the BMS algorithm, current integration, voltage behaviour, temperature, battery chemistry, calibration and operating history.

### SoH — state of health

SoH is an estimated health indicator. Its definition may refer to capacity retention, power capability, resistance growth or a manufacturer's composite metric. Two vehicles displaying the same percentage may not be reporting the same physical quantity or using the same test conditions.

**Do not compare SoH percentages across brands as though they were produced by one standardised test.** Record the tool, ECU, definition, conditions and any OEM test report.

### SoP — state of power / power limits

The BMS may communicate permissible charge and discharge power. These limits can change with temperature, SoC, cell condition, voltage, current, faults and vehicle operating state. A reduced power limit is a system response; it does not by itself prove battery failure.

## 3. Cell imbalance and voltage spread

A voltage difference between monitored cell groups can be relevant, but its meaning depends on:

- battery chemistry and pack design;
- SoC and recent charge/discharge history;
- pack temperature and temperature distribution;
- current direction and magnitude;
- rest time and polarisation effects;
- balancing state and measurement resolution;
- OEM-defined thresholds and test conditions.

A voltage spread observed under high load is not directly interchangeable with one measured after rest or during charging. Capture the operating condition and time relationship.

**Evidence-led approach:** identify the highest and lowest reported group, record the complete data set, observe how the values change under permitted OEM test conditions, and compare only with the correct manufacturer criteria. Do not condemn a cell/module from a single snapshot.

## 4. Temperature and thermal evidence

Battery temperature influences available charge/discharge power and can affect charging behaviour and performance. A BMS may report several sensors distributed across a pack. Sensor count and placement vary.

Look for patterns rather than one isolated value:

- one sensor deviating from neighbouring sensors;
- a group of sensors changing together;
- temperature rise correlated with current or charging;
- implausible readings compared with ambient/other vehicle data;
- thermal-management commands that do not correspond with observed response;
- power limits changing as temperature changes.

A scan value is not a direct measurement of every internal cell temperature. Sensor position and thermal lag matter. Use OEM data definitions and test plans.

## 5. Contactor and pre-charge status

The pack switching arrangement commonly controls connection of the battery to the vehicle HV bus. Some designs use a pre-charge process to manage the voltage difference across downstream DC-link capacitance before main contactors close. Exact circuit topology, sequencing, monitoring and naming vary.

Relevant diagnostic evidence may include:

- BMS/vehicle controller requests and reported states;
- contactor feedback or plausibility status;
- pre-charge state and timing data where exposed;
- pack voltage and DC-link voltage values where OEM data provides them;
- interlock and isolation-monitor status;
- related LV supply, communication and controller DTCs.

This is an interpretation framework only. Do not attempt to operate, bypass, probe or manually sequence contactors using this guide.

## 6. Insulation monitoring and interlock status

Some EV architectures monitor electrical isolation between HV conductors and the vehicle chassis; designs and diagnostic strategies vary. High-voltage interlock loops (where fitted) monitor the integrity/closure of designated HV enclosure or connector interfaces. Neither a generic DTC label nor one scan parameter establishes the physical fault location.

Potential evidence sources include OEM DTC detail, isolation-monitor status, interlock status, environmental history, service events and vehicle-specific guided diagnostics.

**Safety boundary:** do not perform an insulation test or attempt to locate an HV insulation fault using generic instructions. Follow the exact OEM process, equipment requirements and competence controls.

## 7. Battery diagnostic workflow — evidence sequence

1. **Identify:** VIN, model, year, market, battery variant, chemistry if confirmed, pack configuration and software level.
2. **Assess safety:** check for damage, impact, water ingress, overheating, smoke, unusual odour, hissing, venting or other unstable-battery indicators. If unsafe or uncertain, stop and escalate under site emergency procedures.
3. **Define task boundary:** non-HV observation, HV-aware diagnosis, or work requiring the separate HV battery competence and authorisation.
4. **Preserve scan evidence:** complete pre-clear scan, ECU identity, DTC status, event/freeze-frame data and timestamps.
5. **Check LV foundations:** supply condition, grounds, fuses/feeds and wake-up state using OEM procedures.
6. **Capture BMS snapshot:** pack voltage/current, SoC, reported SoH definition, power limits, cell/group voltage values, temperatures, balancing state, contactor/pre-charge and isolation/interlock status where supported.
7. **Record conditions:** ambient and pack temperatures, SoC, charge/discharge state, recent charge history, load/current direction, rest time and vehicle operating state.
8. **Check data plausibility:** compare related sensors and ECU values; note missing, substituted, implausible or stale data.
9. **Form competing hypotheses:** sensor/wiring, LV supply, communication, thermal management, contactor/pre-charge control, cell/group behaviour, software or internal pack fault.
10. **Use OEM test plan:** perform only procedures permitted by the exact vehicle documentation and the technician's competence.
11. **Confirm cause:** establish a repeatable evidence chain; do not equate a BMS estimate or DTC with a proven failed component.
12. **Validate and document:** OEM post-repair checks, scan, operating conditions, remaining limitations and customer concern verification.

## 8. Battery symptom-to-evidence matrix

| Symptom / report | Evidence to capture | Alternative explanations to consider |
|---|---|---|
| Reduced available power | BMS charge/discharge power limits, SoC, temperatures, DTCs, requested/actual torque | Cold/hot pack, low/high SoC, inverter/motor/thermal issue, vehicle strategy |
| Reduced range | SoC history, energy use, temperature, tyre/road/load factors, OEM SoH definition | Driving conditions, HVAC use, tyres, route, calibration, accessory load |
| Charge rate lower than expected | Charge-session power curve, SoC, pack temperature, BMS charge limit, EVSE data | EVSE/supply limit, charging curve, thermal conditioning, battery limit, communication |
| Battery imbalance DTC | Full cell/group data, conditions, balancing state, event history | Sensor/data issue, operating condition, group capacity/resistance difference, connection issue |
| Isolation-related DTC | Exact OEM DTC, status, monitor data, event history and service context | Moisture/contamination, component insulation issue, harness/connector issue, monitor or supply fault |
| Contactor/pre-charge DTC | Controller states, pack/DC-link data where exposed, LV supply, interlock and communication DTCs | LV supply, controller request, feedback circuit, pre-charge component, contactor or downstream system |
| Battery temperature warning | All available temperature sensors, ambient, thermal commands/status, recent load/charge | Sensor plausibility, coolant flow/control, heat exchanger/refrigerant issue, actual pack thermal event |

## 9. SoH and battery test repeatability

A battery health result must be interpreted with its method and conditions. A 2026 vehicle-level study by Bilfinger et al. evaluated state-of-health (SoH) determination and differential-voltage analysis under variations in charging power, ambient temperature, current direction and resting SoC, and examined reproducibility across vehicles of the same model. The authors report that results were robust and reproducible when boundary conditions were consistently controlled. This is research evidence from specified BEV models and a defined measurement method; it does not validate every aftermarket SoH test or make results universally comparable. The practical teaching rule remains: a battery-health result without its method and test conditions is incomplete evidence.

Record, where available:

- test provider/tool and software version;
- stated SoH definition and calculation method;
- battery temperature and ambient conditions;
- starting/ending SoC;
- charge/discharge current and power profile;
- rest period and preceding usage;
- test duration and completion status;
- OEM reference method, if one exists.

Do not use an aftermarket SoH result as an OEM warranty decision unless the manufacturer explicitly accepts that method.

## 10. Safety and competence boundary

The UK National Occupational Standards distinguish diagnosis of EV powertrain and ancillary systems (IMIEV05) from diagnosis, testing and rectification of faults in EV HV batteries (IMIEV10). Battery work has its own competence scope.

This module does not include pack disassembly, cell replacement, live probing, generic isolation, prove-dead, insulation-test steps, contactor operation, interlock bypass or emergency response procedures. Those require exact OEM instructions, suitable equipment, workplace controls and the appropriate training/authorisation. For unstable or damaged vehicles, use the site's emergency and escalation procedures.

## 11. Source register

- **S1 — UK NOS IMIEV10:** HV battery diagnosis, test and rectification competence. https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries
- **S2 — UK NOS IMIEV05:** EV powertrain and ancillary diagnosis competence. https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S3 — HSE: Electric and hybrid vehicles:** UK workplace safety guidance. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S4 — Element Energy / Energy Technologies Institute, Battery Cost and Performance and BMS Capability Report (2016):** BMS monitoring, evaluation, cell balancing, communication and state estimation. https://ukerc.rl.ac.uk/publications/technical_report/AdHoc_ESD_TR1006_7.pdf
- **S5 — Philip Bilfinger, Philipp Rosner, Markus Schreiber, Tobias Brehler, Cristina Grosu, Jan Schöberl, Kareem Abo Gamra and Markus Lienkamp, “Battery pack diagnostics for electric vehicles: Robustness of the state of health measurement and differential voltage analysis at the vehicle level”, eTransportation 28 (2026), Article 100589, DOI: 10.1016/j.etran.2026.100589.** Vehicle-level research on Volkswagen ID.3, Cupra Born and Tesla Model 3; evaluates charging power, ambient temperature, current direction, resting SoC, reproducibility and comparability. Research method and boundary conditions must be retained; not an OEM warranty test or a universal aftermarket-tool validation. https://doi.org/10.1016/j.etran.2026.100589
- **S6 — Shreeram V. Kulkarni et al., “Advanced battery diagnostics for electric vehicles using CAN based BMS data with EKF and data driven predictive models”, Scientific Reports 15, Article 32848 (2025), published 25 September 2025:** an experimental 15S2P, 48 V, 30 Ah LiFePO₄ pack study using CAN-acquired cell voltage, temperature, current and SoC data, with EKF, Random Forest, PCA, clustering and DTW methods. This is a specific experimental pack and model, not a representative modern BEV traction-pack specification or a universal validated diagnostic procedure. https://www.nature.com/articles/s41598-025-18042-6

**Source-quality note for S6:** the published article's upper-voltage SoC reset expression in Equation (4) appears to repeat the lower-bound parameter `V_min` rather than define a distinct upper-bound parameter. This is an apparent publication error, not an accepted engineering rule. AutoLogic does not reproduce or implement that expression. Any use of the paper's algorithms requires independent equation review, author clarification where necessary, and validation against the actual cell chemistry, pack configuration and OEM data.

## 12. QA and release status

**Checks performed during drafting**

- SoC, SoH and power-limit concepts are distinguished.
- Cell/group/pack measurement levels are not conflated.
- Operating conditions are required when interpreting voltage spread and battery health.
- Temperature distribution and sensor plausibility are included.
- Contactor/pre-charge and isolation/interlock are discussed only at functional/evidence level.
- No generic HV measurement, insulation, isolation, pack-opening or repair instructions are supplied.
- The UK distinction between IMIEV05 and IMIEV10 is retained.
- Source limitations and date/context are recorded.

**Outstanding before customer publication**

- Technical review against current OEM battery diagnostic information for selected BEV examples.
- Add anonymised, source-backed battery scan examples or explicitly synthetic teaching data.
- Build interactive cell/group trend visualisation using labelled synthetic datasets, with no implication that invented values are OEM limits.
- Add source-version and verification-date metadata to the master register.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
