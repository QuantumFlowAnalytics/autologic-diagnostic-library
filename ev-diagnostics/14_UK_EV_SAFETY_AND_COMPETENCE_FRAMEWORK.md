# 14 — UK EV safety, competence and diagnostic-work boundaries

**Status:** Essential safety framework — draft for technical review  
**Jurisdiction:** United Kingdom  
**Scope:** Defines how this learning resource distinguishes non-HV activity, HV-aware diagnosis, HV isolation and re-energisation, HV battery diagnosis, and unstable-vehicle response. It is not a qualification, authorisation, risk assessment or substitute for employer procedures and vehicle-manufacturer instructions.

## 1. Why competence must be explicit

“Working on an EV” is not one competence level. The task, vehicle condition, system voltage, exposed components, stored energy and manufacturer procedure determine the hazards and competence required.

The UK National Occupational Standards (NOS) separate several activities:
- **IMIEV01 (Version 4; current listing; indicative review 2027):** non-HV operations on, near or with an EV. Approved 2024. The standard explicitly states that it does not deem a person competent to maintain, service or repair HV systems or components. [S1]
- **IMIEV04 (Version 4; current listing; indicative review 2027):** isolate and re-energise HV systems. Approved 2024. This is a distinct competence involving vehicle information, dynamic risk assessment, identification of HV components, appropriate PPE, work-area controls and following the manufacturer's isolation and re-energisation procedures. [S2]
- **IMIEV05 (Version 3; current listing; indicative review 2027):** diagnose and rectify faults in EV powertrain and ancillary systems, excluding the HV battery, which is covered separately. Approved 2024. [S3]
- **IMIEV10 (Version 1; current listing; indicative review 2027):** diagnose, test and rectify faults in EV HV batteries, including determining battery condition. Approved 2024. [S4]
- **IMIEV02a (Version 4; current listing; indicative review 2027):** provide a first response to a broken-down or accident-damaged EV where HV and/or LV systems may be damaged. Approved 2024. This is a distinct first-response competence; the standard does not confer competence to maintain, service or repair HV systems. [S5]
- **IMIEV02b (Version 1; current listing; indicative review 2027):** manage unstable HV systems. Approved 2024. This is a separate competence for vehicles with HV damage that are showing signs of instability or potential instability; the standard does not confer competence to maintain, service or repair HV systems, and this is not ordinary diagnostic work. [S6]

The standards are task-specific. One must not infer that holding one competence automatically authorises all other EV/HV tasks.

## 2. Competence boundary matrix

| Activity | Relevant UK NOS reference | What this resource may teach | What it must not imply |
|---|---|---|---|
| Non-HV work around an EV | IMIEV01 | Hazard awareness, vehicle identification, escalation and protection against damaging HV components | Authority to maintain, service or repair HV systems |
| HV isolation / re-energisation | IMIEV04 | Why isolation is a distinct competence; importance of OEM instructions, dynamic risk assessment, appropriate PPE, work-area controls and suitable equipment | A generic isolation sequence or proof that a vehicle is safe |
| Powertrain and HV ancillary diagnosis/rectification | IMIEV05 | System architecture, evidence interpretation, fault hypotheses and diagnostic principles | Automatic authority to work on every HV component |
| HV battery diagnosis, testing and rectification | IMIEV10 | Battery system concepts, diagnostic evidence and limits of generic data | Authority to open, test, repair or handle an HV pack |
| First response to broken-down / accident-damaged EV | IMIEV02a | Recognition of a distinct first-response risk-assessment and escalation role | HV repair authority or a generic recovery, movement, isolation or repair procedure |
| Unstable HV system management | IMIEV02b | Recognition that an unstable HV-damaged vehicle requires a distinct emergency response and escalation | HV repair authority or a generic battery-fire, damaged-pack or rescue procedure |

This matrix is an educational orientation aid, not a legal determination of an individual's competence. Employers must assess the actual task, training, experience, authorisation, equipment and working environment.

## 3. HSE principles relevant to workshop diagnosis

HSE guidance highlights additional hazards associated with EVs, including unexpected vehicle movement, high-voltage electrical components, stored energy, damaged batteries and vehicle-specific design. It emphasises access to manufacturer-specific information and precautions appropriate to the task. [S7]

The learning platform therefore adopts these rules:

1. Identify the exact vehicle and variant before relying on a generic diagram.
2. Treat vehicle condition and damage history as part of the diagnostic evidence.
3. Do not infer that an inactive vehicle, open contactor indication, low 12 V battery or absent warning lamp proves the HV system is safe.
4. Do not use generic content as an isolation, prove-dead, live-testing, battery-opening or re-energisation procedure.
5. Escalate suspected battery damage, abnormal heating, smoke, venting, coolant loss affecting HV equipment or other instability under site emergency arrangements and OEM instructions.
6. Do not pressure-wash or carry out intrusive cleaning around HV components without vehicle-specific guidance.
7. Keep remote keys and vehicle activation under the workplace controls required for the task.

## 4. Diagnostic education versus permission to perform work

This platform teaches the learner to:
- understand system architecture and component function;
- interpret diagnostic trouble codes and data with context;
- distinguish observations, measurements, inferences and confirmed causes;
- identify what information is missing;
- select the correct OEM information source;
- recognise when a task crosses into a different competence or authorisation boundary;
- record and communicate evidence clearly.

It does not grant permission to:
- isolate or re-energise an HV system;
- measure or probe exposed HV circuits;
- remove HV components or open a battery enclosure;
- perform internal battery testing or repair;
- bypass interlocks, contactors, insulation monitoring or protective controls;
- work on an unstable/damaged HV vehicle outside the required emergency arrangements;
- recover, tow, store or transport a damaged EV without the applicable procedures.

## 5. How every diagnostic exercise will display its boundary

Every exercise and case study must state:
- **Learning objective:** what the learner is expected to understand.
- **Evidence supplied:** scan data, session records, observations or synthetic values.
- **Evidence limitations:** what the data cannot establish.
- **Required source:** OEM service information, diagnostic-tool documentation or relevant UK guidance.
- **Competence boundary:** non-HV awareness, HV-aware diagnosis, HV-authorised task or specialist/emergency escalation.
- **Stop/escalate condition:** when the scenario should not proceed as a routine diagnostic task.

A synthetic training case must never imply that a real vehicle should be operated, charged or tested to reproduce a potentially unsafe condition.

## 6. Source and standards register

- **S1 — IMI NOS IMIEV01, Carry out non-high-voltage operations on, near or with an electric vehicle.** Approved 2024; current listing. Explicitly excludes competence to maintain, service or repair HV systems. https://www.ukstandards.org.uk/en/nos-finder/IMIEV01/carry-out-non-high-voltage-operations-on%2C-near-or-with-an-electric-vehicle
- **S2 — IMI NOS IMIEV04, Isolate and re-energise high-voltage systems in an electric vehicle.** Approved 2024. Distinct isolation/re-energisation competence. https://www.ukstandards.org.uk/en/nos-finder/IMIEV04/isolate-and-re-energise-high-voltage-systems-in-an-electric-vehicle
- **S3 — IMI NOS IMIEV05, Diagnose and rectify faults in an electric vehicle powertrain and ancillary systems.** Approved 2024; excludes HV battery diagnosis. https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S4 — IMI NOS IMIEV10, Diagnose, test and rectify faults in electric vehicle high-voltage batteries.** Approved 2024; separate battery competence. https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries
- **S5 — IMI NOS IMIEV02a, Provide a first response to a broken-down or accident-damaged electric vehicle.** Distinct first-response standard covering vehicles that may have HV and/or LV system damage. https://www.ukstandards.org.uk/en/nos-finder/IMIEV02a/provide-a-first-response-to-a-broken-down-or-accident-damaged-electric-vehicle
- **S6 — IMI NOS IMIEV02b, Manage unstable high-voltage systems in an electric vehicle.** Separate competence for an unstable or potentially unstable HV-damaged vehicle. https://www.ukstandards.org.uk/en/nos-finder/IMIEV02b/manage-unstable-high-voltage-systems-in-an-electric-vehicle
- **S7 — HSE, Electric and hybrid vehicles.** UK workplace guidance on EV hazards, vehicle-specific information and work controls. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm

## 7. How the six standards relate to this BEV learning programme

This is a curriculum relevance map, not an equivalence claim. The modules do not award, replace or assess the occupational competence described by the NOS.

| UK NOS | Relevant learning content | Exact limit of the mapping |
|---|---|---|
| IMIEV01 | Safety and vehicle-identification boundaries repeated across Modules 01–03 and 07–15; explained explicitly in Module 14. | Hazard-awareness support only. It does not turn any module into HV work training or confer competence to maintain, service or repair HV systems. |
| IMIEV04 | Module 14 explains isolation/re-energisation as a separate competence and requires OEM procedures, risk controls and appropriate authorisation. | No generic isolation or re-energisation procedure is taught. The programme does not assess or certify IMIEV04 competence. |
| IMIEV05 | System-level powertrain and ancillary diagnostic reasoning in Modules 01–03 and 05–08, 10–13 and 15. | Educational architecture and evidence interpretation only. The standard's actual performance criteria, OEM-specific tests and workplace competence assessment are not delivered by these modules. HV battery diagnosis is excluded from IMIEV05 and treated separately. |
| IMIEV10 | Module 04 covers BMS concepts, battery data interpretation, SoC/SoH limitations, cell/group evidence and competing diagnostic hypotheses; selected synthetic battery scenarios appear in Module 09. | This is not HV battery practical training, pack opening, internal testing, repair instruction or an assessment of IMIEV10 competence. |
| IMIEV02a | Module 14 identifies the distinct first-response role and its escalation/handover boundary. | The BEV programme is not a first-responder or vehicle-recovery course. It does not teach a complete incident response, vehicle movement or recovery procedure. |
| IMIEV02b | Module 14 identifies unstable HV-damaged vehicles as a distinct emergency-management boundary. | The BEV programme is not an unstable-HV incident-management course. It does not teach thermal-runaway intervention, hot-zone selection, emergency control measures or unstable-pack recovery. |

**Scope conclusion:** the six NOS entries cover electrically propelled vehicles more broadly than this programme's first-release BEV learning scope. Their inclusion provides UK competence context; it does not make the course a complete HEV, PHEV, FCEV or emergency-response programme.

## 8. QA and release status

**Checks performed during drafting**
- Six distinct UK NOS activity areas are separated, including IMIEV02a first response and IMIEV02b unstable-HV management.
- IMIEV01's explicit non-HV limitation is retained.
- IMIEV05 and IMIEV10 are not conflated.
- Isolation/re-energisation and unstable-vehicle management are not treated as routine diagnostics.
- No generic isolation, live-test, pack-opening or emergency-response sequence is supplied.
- HSE and NOS sources are UK-specific and linked directly.

**Outstanding before customer publication**
- Verify the current status and wording of each NOS at final release.
- Review all platform pages and exercises against this competence matrix.
- Independent UK EV safety specialist review.
- Ensure all customer-facing safety notices remain visible on mobile and in the PDF.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
