# 09 — EV diagnostic case studies and evidence exercises

**Status:** Training module — synthetic teaching cases; not real customer jobs  
**Scope:** Diagnostic reasoning and evidence interpretation. All numerical values and scan excerpts below are invented for training and are not OEM specifications, acceptance limits or pass/fail thresholds.

> **Training-data warning:** Do not use the synthetic values as a reference for a real vehicle. Real diagnosis requires the exact vehicle's OEM data definitions, test conditions and service procedures.

## Case 1 — DC charging power reduces earlier than the driver expects

### Customer report
“Rapid charging starts normally, but the power drops much earlier than I expect.”

### Vehicle and session context
- Vehicle: fictional BEV, single-motor, 400 V-class architecture.
- Battery: fictional liquid-cooled pack.
- Session: compatible DC EVSE; no EVSE fault recorded.
- Ambient: 8 °C.
- Starting SoC: 42%.
- Battery temperature at session start: 9–11 °C.

### Synthetic scan/session evidence

| Parameter | Training observation |
|---|---:|
| EVSE available power | 150 kW |
| Vehicle-reported charge power limit at start | 62 kW |
| Actual session power after ramp | 59 kW |
| Battery temperature range at start | 9–11 °C |
| BMS charge-limit status | Temperature conditioning limit active |
| Relevant battery DTC | None stored in this synthetic example |
| EVSE event log | No interruption or derating event |

### Diagnostic reasoning
1. The EVSE has capacity above the vehicle's reported permitted limit.
2. Actual charging power is close to the vehicle-reported limit.
3. The BMS reports a temperature-related charging constraint.
4. The battery is relatively cold in the stated ambient conditions.
5. The available evidence supports a controlled battery charge-power limitation more strongly than an EVSE failure or an OBC fault.

### What is not yet proven
- That every temperature sensor is accurate.
- That the thermal-management system is functioning correctly.
- That the displayed BMS limit uses a particular OEM algorithm.
- That the battery is defective.

### Next evidence to obtain
Compare temperature channels and thermal-management command/feedback over time using the OEM diagnostic plan. Review the exact vehicle's charging curve and battery conditioning strategy. Do not use the invented 62 kW value as a real-world threshold.

### Training conclusion
**Most supported interpretation:** charging power is being constrained by the vehicle's reported battery temperature limit.  
**Confidence:** moderate within the synthetic scenario.  
**Confirmed component failure:** none.

---

## Case 2 — AC charging fails; DC rapid charging works

### Customer report
“Public rapid charging works, but the vehicle will not charge at home on AC.”

### Vehicle and session context
- Vehicle: fictional BEV with separate AC OBC and DC charging path.
- AC test: known-compatible EVSE; session does not progress to energy transfer.
- DC test: compatible rapid charger completes a session.
- No physical damage reported.

### Synthetic scan/session evidence

| Evidence | Training observation |
|---|---|
| DC charging | Session completes |
| AC EVSE | Supply and self-test reported normal |
| Charge inlet detection | Connector detected |
| Charge-port lock | Lock status reported engaged |
| OBC ECU | Communicates; one historic AC input plausibility DTC |
| BMS | Charge permission available |
| AC session log | Vehicle terminates session before energy transfer |
| DC session log | No relevant fault recorded |

### Diagnostic reasoning
1. Successful DC charging shows that the battery can accept energy under that DC session's conditions; it does not prove every battery or charging function is fault-free.
2. DC charging does not use the OBC's AC conversion stage as the principal AC-to-DC converter.
3. The fault is therefore more localised to the AC charging path, but not yet to one component.
4. The historic OBC DTC is relevant evidence, not proof of a failed OBC.
5. The inlet, AC detection/protection, EVSE compatibility, OBC, control and communication still need to be separated.

### Next evidence to obtain
- Exact DTC status, occurrence data and OEM description.
- AC input state and vehicle-reported charging state.
- Correct wiring and functional description for this exact model.
- OEM guided test for the AC charging system.
- Comparison with a verified compatible AC supply where permitted.

### Training conclusion
**Most supported interpretation:** investigate the AC-specific charging path first.  
**Confidence:** moderate for the diagnostic direction; low for any component verdict.  
**Confirmed component failure:** none.

---

## Case 3 — Multiple ECUs report communication faults after a low-voltage event

### Customer report
“Several warning messages appeared after the vehicle had been left unused. It would not enter READY on the first attempt.”

### Vehicle and event context
- Vehicle: fictional BEV.
- The 12 V auxiliary battery was reported weak by an independent battery test.
- Vehicle had been parked for several days.
- No collision or water-ingress history reported.

### Synthetic scan evidence

| ECU / system | Training observation |
|---|---|
| Vehicle control unit | Several lost-communication DTCs, historic |
| Battery management | One communication DTC, historic |
| Electric power steering | Invalid/missing message DTC, historic |
| ABS/ESC | Undervoltage event recorded |
| Gateway | Intermittent communication event |
| 12 V battery | Test result indicates poor state of charge and reduced condition |
| After approved LV support and retest | Most secondary communication DTCs do not recur |

### Diagnostic reasoning
1. Several modules recorded communication-related events in a similar period.
2. The 12 V battery evidence provides a plausible shared cause affecting ECU supply and wake-up behaviour.
3. The fact that most secondary DTCs do not recur after approved LV support strengthens this hypothesis.
4. It does not prove that every network segment, ECU or connection is fault-free.
5. The vehicle's READY issue still requires the exact OEM procedure and a complete retest.

### Next evidence to obtain
- Battery test details and OEM LV battery criteria.
- Supply/ground evidence under the specified vehicle states.
- Full scan after the vehicle has completed the OEM sleep/wake procedure.
- Confirmation that no primary communication or system DTC returns.
- Check for abnormal parasitic drain if the battery becomes discharged again.

### Training conclusion
**Most supported interpretation:** low-voltage supply instability is a plausible common contributor to the multiple secondary communication events.  
**Confidence:** moderate within the synthetic scenario.  
**Confirmed component failure:** the training scenario establishes a weak LV battery test result, but does not prove it is the only cause of every DTC.

---

## Case 4 — Reduced propulsion with a battery power limit

### Customer report
“Acceleration is noticeably reduced, particularly when the vehicle is cold.”

### Synthetic evidence

| Parameter | Training observation |
|---|---|
| BMS discharge-power limit | Reduced compared with the vehicle's own warm-condition reference |
| Battery temperature | Low after overnight cold soak |
| Inverter temperature | Within the fictional vehicle's normal reported operating state |
| Motor position feedback | Plausible and stable in the captured data |
| Torque request | Higher than permitted torque |
| Torque actual | Tracks the permitted torque |
| Relevant DTC | No active inverter or motor DTC in the synthetic capture |

### Diagnostic reasoning
The mismatch between requested and delivered torque is consistent with the vehicle applying a power limit. The BMS reports reduced discharge permission while the battery is cold. The evidence points towards a battery-condition-related operating limit rather than immediate proof of inverter or motor failure.

### Next evidence to obtain
Review the exact vehicle's cold-temperature operating strategy, battery conditioning status, BMS limits and OEM reference data. Repeat comparison only under controlled, documented conditions.

### Training conclusion
**Most supported interpretation:** battery discharge-power limitation is controlling available torque in this scenario.  
**Confidence:** moderate within the synthetic scenario.  
**Confirmed component failure:** none.

---

## Case 5 — Thermal warning with one temperature channel out of family

### Customer report
“A battery temperature warning appeared during a normal journey. The vehicle subsequently limited available power.”

### Vehicle and event context
- Vehicle: fictional BEV with liquid-cooled traction battery.
- Ambient: 18 °C.
- Vehicle had completed a moderate journey before the warning.
- No collision, underbody impact or visible coolant leak reported in the synthetic scenario.

### Synthetic scan evidence

| Evidence | Training observation |
|---|---|
| Battery temperature channels | One reported channel is materially different from the other pack channels |
| Ambient and soak context | Other reported channels are broadly plausible for the stated conditions |
| BMS status | Temperature-related power limitation active |
| Thermal controller | Cooling request present |
| Pump feedback | Reported feedback available; physical coolant flow not independently established |
| DTC context | One temperature-sensor plausibility DTC; no pack isolation or cell-voltage DTC in this example |

### Diagnostic reasoning
1. The warning and power limitation are genuine reported vehicle states in the scenario.
2. The disagreement between one temperature channel and the others raises a sensor-plausibility hypothesis.
3. It does not prove that the outlying channel is wrong: local temperature gradients and sensor location must be understood.
4. The cooling request and reported pump feedback do not establish actual coolant flow or heat transfer.
5. The safest interpretation is to preserve the limitation and follow the exact OEM battery-temperature diagnostic path; do not attempt to reproduce a potentially unsafe thermal event.

### Next evidence to obtain
Review the OEM sensor-location map, parameter definitions, event data and prescribed plausibility test. Establish whether the reported temperature is consistent with adjacent sensors and other independent evidence using only approved procedures.

### Training conclusion
**Most supported interpretation:** a temperature-channel plausibility issue is a leading hypothesis, but a genuine local thermal condition remains possible.  
**Confidence:** moderate for the hypothesis; low for any component verdict.  
**Confirmed component failure:** none.

---

## Case 6 — 12 V supply instability and intermittent DC–DC status

### Customer report
“The vehicle intermittently fails to wake or enter READY after being parked. Several unrelated warning messages may appear.”

### Vehicle and event context
- Vehicle: fictional BEV with an HV-to-LV DC–DC converter.
- The 12 V auxiliary battery has a recent history of low state of charge.
- The vehicle has been left unused for variable periods.
- No assumption is made that the converter is defective.

### Synthetic scan and measurement evidence

| Evidence | Training observation |
|---|---|
| 12 V battery | State-of-charge test indicates low charge; battery condition requires separate assessment |
| DC–DC ECU status | Converter not enabled during one captured wake attempt |
| Vehicle state | READY request was not accepted in that capture |
| BMS / VCU | A wake/enable prerequisite was not reported as satisfied |
| Network DTCs | Several intermittent communication DTCs recorded during the same event |
| After approved LV battery support | Vehicle wakes normally on one repeat; no conclusion about long-term reliability |

### Diagnostic reasoning
1. The converter being inactive during one capture does not prove converter failure.
2. The vehicle was not in a confirmed state where the DC–DC converter was expected to be enabled.
3. The low 12 V battery condition and unmet wake/enable prerequisite may explain the observed converter state.
4. The temporary improvement after approved LV support supports an LV supply/wake-state hypothesis, but one successful repeat does not establish a permanent repair.
5. Battery condition, sleep/wake strategy, parasitic load, converter enable logic and relevant wiring/network evidence remain to be separated.

### Next evidence to obtain
Use the exact OEM sleep/wake and DC–DC diagnostic strategy. Record the vehicle state, LV battery test, converter request/enable/feedback and related ECU data across the specified operating sequence. Do not infer a failed converter from a single inactive status.

### Training conclusion
**Most supported interpretation:** LV supply and wake/enable conditions are the first evidence path; converter failure is not established.  
**Confidence:** moderate for the diagnostic direction; low for a component verdict.  
**Confirmed component failure:** none.

---

## 10. Evidence-quality framework

Every case study must separate four categories:

1. **Observation:** what the customer, tool or technician directly observed.
2. **Measurement:** a recorded value with unit, source, time and operating condition.
3. **Inference:** what the evidence suggests, including competing hypotheses.
4. **Confirmation:** the test or repeatable result that establishes the cause.

A training case must not silently convert an inference into a confirmed repair diagnosis.

## 11. Learner assessment

For each case, answer:

- Which evidence is directly observed and which is inferred?
- What is the strongest current hypothesis?
- Which alternative explanations remain viable?
- What single next item of evidence would most reduce uncertainty?
- What would be unsafe or unjustified to conclude from the supplied data?
- What OEM information is essential before physical testing?

### Marking rubric

| Criterion | 0 points | 1 point | 2 points |
|---|---|---|---|
| Evidence separation | Treats DTC as verdict | Some separation | Clearly separates observation, measurement, inference and confirmation |
| Hypothesis quality | Jumps to a component | One plausible path | Ranks multiple plausible paths |
| Next test | Irrelevant or unsafe | Partly useful | Safe, discriminating and OEM-directed |
| Limitations | Ignores uncertainty | Notes one limitation | States what the evidence cannot prove |
| Validation | No retest plan | General retest | Specific OEM post-repair validation |

**Maximum:** 10 points per case. This is a learning rubric, not a formal qualification assessment.

## 12. Source and data integrity

All six cases are deliberately synthetic and authored for diagnostic reasoning practice. They are not derived from real customer vehicles, workshop records, OEM diagnostic captures or proprietary service data. Numerical values are illustrative only.

Technical principles used in the cases are cross-referenced to the relevant modules:
- charging-system principles: `05_CHARGING_SYSTEMS_AND_DIAGNOSTICS.md`;
- battery/BMS interpretation: `04_HV_BATTERY_AND_BMS_DIAGNOSTICS.md`;
- inverter/motor and torque limits: `06_INVERTER_MOTOR_DRIVETRAIN_DIAGNOSTICS.md`;
- vehicle network and LV-related communication reasoning: `08_VEHICLE_NETWORKS_AND_DIAGNOSTIC_COMMUNICATIONS.md`.

## 13. QA and release status

**Checks performed during drafting**

- Six cases are explicitly identified as synthetic.
- No synthetic number is represented as an OEM specification or pass/fail threshold.
- Each case separates evidence, inference and confirmation.
- Each case includes alternative hypotheses and next evidence.
- No unsafe HV test instruction is included.
- No fictional repair is presented as a confirmed real-world repair.
- Learner assessment rewards uncertainty management and evidence quality.

**Outstanding before customer publication**

- Independent technical review of each case against the associated system module.
- Build interactive learner questions and feedback with accessible controls.
- Add a case-study index with filters by system and symptom.
- Verify the full learning path and mobile rendering.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
