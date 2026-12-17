# AutoLogic Academy — BEV Diagnostics: master contents and learning route

**Product scope:** Battery Electric Vehicle (BEV) diagnostic education and reference.  
**Audience:** Automotive technicians and diagnostic learners.  
**Status:** Development edition — not approved for customer publication.  
**Core principle:** STOP GUESSING. START DIAGNOSING.

## How to use this programme

Work through the modules in sequence. Each module builds a different part of the diagnostic method: understand the architecture, identify components, assess tool capability, interpret system evidence, follow safe boundaries and document conclusions.

The material is designed to support technical understanding and diagnostic reasoning. It is not a vehicle-specific OEM repair manual, a qualification, a substitute for recognised competence or permission to perform HV work.

## Master contents

| Module | Subject | Main learning outcome |
|---|---|---|
| 01 | [BEV architecture and energy flow](01_BEV_ARCHITECTURE.md) | Understand the main electrical and control-system relationships in a BEV. |
| 02 | [Component identification and function](02_COMPONENT_IDENTIFICATION.md) | Recognise generic component families and understand their roles. |
| 03 | [Diagnostic equipment and data capability](03_DIAGNOSTIC_EQUIPMENT_AND_DATA.md) | Define the diagnostic question and assess tool coverage. |
| 04 | [HV battery and BMS diagnostic reasoning](04_HV_BATTERY_AND_BMS_DIAGNOSTICS.md) | Interpret BMS evidence, operating limits and competing hypotheses. |
| 05 | [Charging systems and fault diagnosis](05_CHARGING_SYSTEMS_AND_DIAGNOSTICS.md) | Separate AC, DC, EVSE and vehicle-side charging evidence. |
| 06 | [Inverter, motor and drivetrain diagnosis](06_INVERTER_MOTOR_DRIVETRAIN_DIAGNOSTICS.md) | Understand traction control, torque, regeneration and drive-unit faults. |
| 07 | [Thermal-management diagnosis](07_THERMAL_MANAGEMENT_DIAGNOSTICS.md) | Understand thermal influences on battery, drive and charging operation. |
| 08 | [Vehicle networks and diagnostic communications](08_VEHICLE_NETWORKS_AND_DIAGNOSTIC_COMMUNICATIONS.md) | Interpret ECU communication, CAN, Ethernet, UDS and DoIP concepts. |
| 09 | [Diagnostic case studies](09_DIAGNOSTIC_CASE_STUDIES.md) | Practise evidence-led reasoning using clearly labelled synthetic cases. |
| 10 | [Symptom-led diagnostic pathways](10_SYMPTOM_LED_DIAGNOSTIC_PATHWAYS.md) | Move from customer symptom to evidence and targeted next investigation. |
| 11 | [Diagnostic evidence and technical reporting](11_DIAGNOSTIC_EVIDENCE_AND_REPORTING.md) | Separate observations, measurements, inferences and confirmed causes. |
| 12 | [Low-voltage and DC–DC diagnostics](12_LOW_VOLTAGE_AND_DC_DC_DIAGNOSTICS.md) | Investigate LV supply, converter operation and wake/sleep behaviour. |
| 13 | [Thermal architecture and data interpretation](13_THERMAL_MANAGEMENT_DIAGNOSTICS.md) | Understand thermal-loop architecture, component relationships and command/feedback/physical-result distinctions. |
| 14 | [UK EV safety and competence framework](14_UK_EV_SAFETY_AND_COMPETENCE_FRAMEWORK.md) | Distinguish UK competence areas and the boundaries of diagnostic work. |
| 15 | [Diagnostic-tool capability and coverage](15_DIAGNOSTIC_TOOL_CAPABILITY_AND_COVERAGE.md) | Assess exact vehicle/ECU coverage, protocols, data, routines and authorisation. |

## Interactive learning resources

- [Interactive diagnostic case lab](case-lab.html) — synthetic scenarios and learner decisions.
- [Symptom pathway explorer](pathway-explorer.html) — six symptom-led evidence pathways.
- [EV diagnostic data visualiser](data-visualiser.html) — synthetic battery voltage, thermal and charging datasets.
- **Evidence-led subsystem exercises:** Module 05 AC/DC session comparison; Module 06 torque-limit trace; Module 07 thermal sensor-divergence trend; Module 12 LV/DC–DC wake-state timeline. Each is explicitly synthetic and includes interpretation limits and learner tasks.
- [BEV diagnostic evidence worksheet](WORKSHEET_DIAGNOSTIC_EVIDENCE.md) — printable job-evidence and reasoning record.
- **Worked evidence-report exercise:** Module 11 — synthetic LV/wake-state record, evidence classification and defensible customer-facing conclusion.
- **Diagnostic-tool coverage exercise:** Module 15 — synthetic partial-coverage assessment, including unverified parameter scaling and unavailable ECU data.
- **Network evidence exercise:** Module 08 — synthetic multi-ECU event correlation, primary versus secondary communication faults and diagnostic-layer boundaries.
- [BEV component-location cutaway](assets/bev-component-identification.svg) — major components shown in approximate installed vehicle positions.
- [Front-compartment component layout](assets/bev-front-compartment-installed.svg) — representative installed arrangement of the drive unit, inverter, OBC/DC–DC, LV battery and thermal auxiliaries.
- [Thermal components in vehicle context](assets/bev-thermal-management-circuits.svg) — approximate installed locations and conceptual thermal paths, not a vehicle plumbing diagram.
- [Image and illustration register](IMAGE_CREDITS.md) — purpose, scope and limitations of every visual asset.

## Learning route

**Stage 1 — Understand the vehicle:** Modules 01–02.  
**Stage 2 — Understand the diagnostic system:** Modules 03 and 08, then Module 15 for tool capability.  
**Stage 3 — Diagnose the major subsystems:** Modules 04–07 and 12. Use Module 13 to deepen thermal-architecture and data-interpretation knowledge.  
**Stage 4 — Apply a disciplined process:** Modules 09–11 and the interactive exercises.  
**Stage 5 — Work within safe and competent boundaries:** Module 14 throughout the programme, not only at the end.

## Evidence and source policy

Every technical claim intended for customer publication must be traceable to a source appropriate to the claim. Priority is given to:
1. exact OEM service information and technical documentation for the vehicle concerned;
2. UK HSE guidance and applicable UK National Occupational Standards;
3. relevant ISO/IEC/UNECE/BSI standards and regulatory material;
4. peer-reviewed research and reputable technical institutions;
5. diagnostic-equipment manufacturer documentation for exact tool coverage.

Generic research does not replace OEM service information. Standards are cited only for their actual scope. A protocol standard does not establish a universal parameter definition, pinout, test threshold or repair procedure.

## Important data and image rules

- All synthetic case values and data visualiser plots are invented for education and are not OEM specifications or pass/fail limits.
- Generic component drawings are representative illustrations, not OEM photographs, not to scale and not vehicle-specific parts-location guides.
- Conceptual diagrams show relationships, not wiring, coolant routing, refrigerant plumbing or service points.
- Real photographs may be added only when source, rights, licence and attribution are established.
- Customer or vehicle identifiers must be removed from published training cases unless a lawful and documented basis for publication exists.

## Publication status

This master contents file organises the development library. It does not signify that the material has passed final technical, safety, browser, accessibility, copyright or editorial review. See [Publication Readiness Gate](PUBLICATION_READINESS.md) for release blockers and evidence requirements.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
