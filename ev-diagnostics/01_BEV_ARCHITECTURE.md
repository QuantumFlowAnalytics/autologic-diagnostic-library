# 01 — BEV architecture and energy flow

**Status:** Engineering learning module — draft for technical review  
**Scope:** Battery electric passenger vehicles (BEVs). This module does not silently extend to HEVs, PHEVs, fuel-cell vehicles or 48 V mild hybrids.  
**Use:** Architecture literacy and diagnostic reasoning. It is not an OEM wiring diagram, repair instruction, isolation procedure or substitute for recognised high-voltage competence.

## Learning outcomes

By the end of this module, a learner should be able to:

1. Trace the principal traction-energy path from the battery to the driven wheels.
2. Explain the distinct functions of the battery management system (BMS), vehicle control unit (VCU), inverter, motor, onboard charger (OBC) and HV-to-LV DC-DC converter.
3. Distinguish AC charging from DC rapid charging at system level.
4. Explain why the 12 V system remains essential in a BEV.
5. Form testable diagnostic hypotheses from symptoms without treating a DTC as proof of component failure.
6. Recognise where architecture and test procedures become vehicle-specific.

## Illustrated architecture plate

![BEV functional electrical architecture showing propulsion, AC and DC charging, HV-to-LV conversion and control communication](assets/bev-functional-electrical-architecture.svg)

**How to read this plate:** solid orange shows the principal traction-energy path; blue shows charging paths; green shows low-voltage supply; dashed purple represents control/diagnostic communication. The diagram is a functional model only. It does not show a specific vehicle's contactor topology, internal protection layout, connector pinout or physical component locations.

**Diagnostic interpretation:** the energy path and the control path are related but different. A controller may request or report a state without proving that the physical component has achieved the expected result. Diagnosis therefore correlates DTC context, requested state, feedback, operating conditions and OEM-directed physical evidence.

## 1. The system in one view

A BEV has two interacting electrical domains:

- **Traction/high-voltage (HV) domain:** stores and distributes energy for propulsion and other high-power loads.
- **Low-voltage (LV) domain:** supplies control units, contactors and vehicle body/electronic loads. The LV battery and its DC-DC charging arrangement are architecture-dependent.

The domains interact through controlled power-conversion and control functions. They must not be treated as electrically interchangeable.

### System overview — four separate views

The first draft used one large graph. On a phone, its long crossing connectors and small labels become difficult to follow. The revised learning layout separates the same system into four smaller views. These are functional diagrams; they are not physical-layout drawings or wiring diagrams.

#### View A — Propulsion energy path

```mermaid
flowchart TB
    BAT["Traction battery pack<br/>DC energy"] --> PDU["HV distribution<br/>contactors / switching"]
    PDU --> INV["Traction inverter<br/>DC to controlled AC"]
    INV --> MOT["Traction motor"]
    MOT --> RED["Reduction gear / differential"]
    RED --> WHL["Driven wheels"]
    WHL -. "Vehicle kinetic energy during braking" .-> MOT
    MOT -. "Generator operation" .-> INV
    INV -. "Controlled energy return" .-> BAT
```

#### View B — Charging paths

```mermaid
flowchart TB
    AC["AC supply / AC EVSE"] --> ACIN["AC inlet contacts"]
    ACIN --> OBC["On-board charger"]
    OBC -->|"DC output"| BAT["Traction battery"]
    DC["External DC rapid charger"] --> DCIN["DC inlet contacts"]
    DCIN -->|"Vehicle-controlled DC path; OBC bypassed"| BAT
    CTRL["Charging control / BMS / vehicle controllers"] -. "Communication, safety coordination and permitted limits" .-> AC
    CTRL -. "Communication, safety coordination and permitted limits" .-> DC
```

**Interpretation:** the OBC performs AC-to-DC conversion for AC charging. During DC rapid charging, the external charging equipment performs the principal conversion; the vehicle still controls and supervises the charging process. The exact switching path varies by vehicle.

#### View C — HV and LV power domains

```mermaid
flowchart TB
    HV["HV traction battery"] --> PDU["HV distribution"]
    PDU --> LOADS["HV consumers<br/>inverter, OBC-related paths,<br/>heating / compressor where fitted"]
    PDU --> DCDC["HV-to-LV DC-DC converter"]
    DCDC --> LV["LV battery and 12 V network"]
    LV --> ECUS["Control units and vehicle electronics"]
    LV -. "Wake-up / control power" .-> BMS["Battery management"]
    LV -. "Wake-up / control power" .-> VCU["Vehicle control"]
    BMS -. "Battery state and limits" .-> VCU
    VCU -. "Requests and coordination" .-> LOADS
```

**Interpretation:** the LV system is a critical control and support domain. It is not a substitute for the traction battery, and the two domains must not be treated as electrically interchangeable.

#### View D — Physical component identification

The component-location plates in Module 02 use original generic vector illustrations. They place the named component families in approximate vehicle context and are explicitly separated from VIN-specific OEM parts-location information:

| Component to identify | What the learner should recognise |
|---|---|
| Traction battery pack | Underfloor or otherwise packaged high-energy storage assembly; external casing only does not reveal internal construction |
| HV distribution / battery junction unit | Enclosure containing high-voltage switching and distribution functions; exact integration varies |
| Traction inverter | Power-electronics assembly controlling electrical power to/from the traction machine |
| Traction motor / drive unit | Electrical machine; may be integrated with inverter and reduction gear |
| On-board charger (OBC) | AC charging conversion assembly; may be integrated with other power electronics |
| HV-to-LV DC-DC converter | Converts traction-bus voltage to the vehicle's low-voltage supply |
| Charge inlet | Vehicle interface for AC and, where supported, DC charging |
| LV auxiliary battery | Supplies low-voltage vehicle systems and control functions |

**Image integrity rule:** every visual must depict or explain the subject named in its caption. A photograph must show the named component in the stated context; an illustrative render must be labelled as an illustration. A combined drive unit must not be captioned as a standalone inverter or motor unless the image clearly identifies the subassemblies. Vehicle-specific location must not be implied by a generic component photograph or vector drawing.

## 2. Propulsion: battery to wheels

1. The traction battery stores energy as **DC**.
2. Contactors and the vehicle's HV distribution arrangement connect the pack to the relevant HV bus when the vehicle's control and safety conditions permit. A pre-charge function may be used to manage the charging of DC-link capacitance before the main connection is made; its implementation is OEM-specific.
3. The traction inverter converts the DC supply into controlled electrical output for the motor. In common AC traction systems, it synthesises variable-frequency, variable-amplitude multiphase AC.
4. The motor converts electrical energy into mechanical torque.
5. A reduction gear and differential (where fitted) transmit torque to the driven wheels. Many BEVs do not require a conventional multi-ratio gearbox, but drivetrain layouts vary.

### Regenerative braking

During regenerative braking, the traction machine operates as a generator. Mechanical energy from the moving vehicle is converted into electrical energy. The inverter and vehicle controls manage the energy flow back towards the HV battery, subject to battery acceptance limits, temperature, state of charge, traction and braking-system constraints.

**Diagnostic implication:** weak or unavailable regeneration does not automatically identify a failed motor or inverter. The cause may lie in operating conditions, battery charge acceptance, temperature, brake blending, control strategy, sensor plausibility or a system fault. Confirm the vehicle's reported data and OEM diagnostic path.

## 3. Battery pack and BMS

The traction battery is not simply a large 12 V battery. It is a high-energy HV assembly containing cells grouped into modules or other pack structures, with mechanical, electrical, thermal and monitoring systems. Exact construction differs by manufacturer and chemistry.

The BMS commonly performs or coordinates functions such as:

- monitoring cell/module voltages and temperatures;
- estimating state of charge (SoC) and state of health (SoH);
- determining or communicating allowable charge/discharge power (often described as a power limit or SoP);
- controlling or supervising balancing, contactor requests and battery protection;
- reporting faults and operating constraints to other vehicle controllers.

Terminology and allocation of functions vary. Some functions may be distributed across pack controllers, battery junction units and vehicle controllers.

**Do not invent universal pass/fail thresholds.** Cell-voltage spread, temperature limits, insulation thresholds, contactor timing, SoC accuracy and power limits must be assessed against the relevant OEM specification, battery state and test conditions.

## 4. Charging: AC is not DC rapid charging

### AC charging

With AC charging, the vehicle's **on-board charger** converts incoming AC electricity into DC suitable for charging the traction battery. The OBC's rating and phase capability constrain the maximum AC charge rate, alongside the supply, EVSE, cable, battery and vehicle limits.

### DC rapid charging

With DC charging, the external charging equipment performs the principal AC-to-DC conversion and supplies controlled DC to the vehicle's battery-side charging system. The vehicle still has to manage authorisation, communication, contactors, safety checks, current/voltage requests and battery limits. The exact path and switching arrangement are vehicle-specific.

**Diagnostic split:** a vehicle that accepts DC but not AC may direct investigation towards the AC inlet path, OBC, AC-side sensing/protection, control or communication. A vehicle that accepts AC but not DC may direct investigation towards the DC inlet/path, charging communication, HV switching, battery limits or associated control. These are hypothesis branches, not component verdicts.

## 5. HV-to-LV DC-DC conversion and the 12 V system

A BEV generally uses an HV-to-LV DC-DC converter rather than a conventional engine-driven alternator to supply the LV network and maintain the auxiliary battery. The LV system supports vehicle controllers and many body/electrical functions; it can also be essential to the wake-up and control sequence that permits HV systems to operate.

**Diagnostic implication:** a weak, discharged or unstable 12 V supply can create no-start/no-ready conditions, communication faults, implausible status reports or multiple apparently unrelated DTCs. Establish LV supply condition and relevant power/ground integrity using the vehicle's prescribed procedures before concluding that multiple HV components have failed.

Do not assume every vehicle uses the same LV nominal voltage, battery chemistry, DC-DC enable strategy or sleep/wake behaviour.

## 6. Thermal management

Battery, power electronics, motor, cabin HVAC and charging performance may depend on active thermal management. A vehicle may use separate coolant loops, shared loops, refrigerant circuits, chillers, heaters, heat pumps or combinations of these.

A thermal complaint can therefore affect more than cabin comfort. Battery temperature can constrain charge/discharge power; component temperatures can cause derating or shutdown; charging performance may be reduced when the pack is outside its permitted temperature window.

**Diagnostic discipline:** identify the actual vehicle's circuit layout before tracing hoses, operating pumps, opening a system or interpreting temperature data. Refrigerant and HV-related work have separate competence and safety requirements.

## 7. Control and communication: energy does not flow on its own

The VCU (or equivalent distributed control architecture) coordinates driver demand, torque requests, operating states and communication between systems. The BMS supplies battery status and permissible operating limits. The inverter controls motor torque. Charging controllers coordinate the vehicle's interaction with the EVSE.

Diagnostic equipment may expose standardised services alongside OEM-specific data identifiers, routines, security access and guided tests. A generic OBD-II reader should not be assumed to expose battery cell data, contactor states, isolation-monitor values, charging handshakes or manufacturer-specific procedures.

A scan tool's displayed label is not proof that the underlying parameter has the same definition, units, scaling or validity across all manufacturers.

## 8. Symptom-led first-pass reasoning

| Customer symptom | Initial system areas to consider | Evidence to obtain before condemning parts |
|---|---|---|
| Vehicle will not enter READY | LV supply, wake-up/authorisation, interlock, HV system status, BMS/VCU communication | Full vehicle scan, DTC status and timestamps, LV supply behaviour, READY-state data, OEM guided test |
| Reduced power / propulsion limited | Battery power limits, temperature, inverter/motor, cooling, sensor plausibility, control strategy | DTC context, requested vs permitted torque/power, battery limits, temperatures, operating conditions |
| AC charging unavailable | EVSE/supply, inlet and lock, OBC, AC sensing/protection, communication and control | Known-good compatible supply where appropriate, charge-session data, OEM status parameters and DTCs |
| DC charging unavailable | DC inlet/path, charge communication, HV switching, battery limits, thermal conditions | EVSE/session evidence, vehicle charge requests and limits, communication status, OEM procedure |
| 12 V battery repeatedly discharges | LV battery condition, DC-DC operation, wake/sleep behaviour, parasitic loads, software | Battery test, sleep-current procedure, DC-DC status under specified conditions, event history |
| Regeneration reduced | Battery acceptance limits, temperature, SoC, brake blending, motor/inverter and control | Requested/available regen, battery charge-power limit, temperatures, brake-system data and DTCs |

This table is a **triage framework**, not a diagnostic decision tree or universal test sequence.

## 9. Evidence-led diagnostic workflow

1. **Identify the vehicle exactly:** VIN, model year, variant, drive configuration, battery/charging specification and software level where available.
2. **Assess safety before diagnosis:** visible damage, warning labels, exposed/damaged HV components, water/fire/impact history and vehicle stability. Stop and escalate if the vehicle may be unsafe or unstable.
3. **Establish competence and work boundary:** determine whether the task is non-HV, HV-aware observation, or work requiring appropriately trained/authorised HV personnel.
4. **Preserve evidence:** record customer wording, warning messages, operating conditions, charge-session information and a complete pre-repair scan before clearing anything.
5. **Check LV foundations:** battery condition, supply stability, grounds and relevant fuses/feeds using OEM information.
6. **Map the affected function:** use the architecture to identify the systems that must cooperate for the reported function.
7. **Separate facts from hypotheses:** label each item as observed, measured, inferred or confirmed.
8. **Use OEM data:** obtain correct wiring diagrams, connector views, specifications, software procedures and test plans for that exact vehicle.
9. **Test the hypothesis safely:** use approved equipment and procedures within the technician's competence. Never infer permission to probe or disconnect HV circuits from this learning module.
10. **Confirm the root cause:** demonstrate that the fault evidence is explained and credible alternatives have been considered.
11. **Validate the repair:** follow OEM post-repair checks, rescan, verify the original customer function and record relevant operating conditions.
12. **Document limitations:** record unavailable data, test conditions, software/version details and any unresolved uncertainty.

## 10. Safety and competence boundary

HSE guidance states that EV designs differ substantially, dangerous voltage may remain after switch-off, and HV systems must be isolated, secured against reconnection and proven dead before work on them. Stored energy may remain in batteries and components even after isolation. Vehicle-specific manufacturer information and suitable equipment are essential.

This module therefore does **not** provide a generic HV isolation sequence, prove-dead method, battery opening instruction, live probing instruction, contactor bypass, interlock bypass or repair procedure. Those tasks require the appropriate training, competence, authorisation, equipment and exact OEM procedure.

The UK National Occupational Standards distinguish diagnosis of EV powertrain and ancillary systems (IMIEV05) from diagnosis and testing of HV batteries (IMIEV10). They are separate competence areas; this learning module is not a qualification or evidence of competence.

## 11. Technical source library

The source list is being organised as expandable reference groups so that learners can open the category they need without scrolling through a dense block of URLs. In the finished academy interface, these groups should become consistent futuristic tabs or segmented navigation panels.

<details>
<summary><strong>UK safety and competence</strong> — HSE and National Occupational Standards</summary>

| ID | Source | Relevance | Limitation |
|---|---|---|---|
| S1 | HSE — Electric and hybrid vehicles | UK workshop hazards, design variation, retained energy, isolation/proving-dead principles and manufacturer information | Safety guidance; not a vehicle-specific repair manual |
| S2 | UK NOS IMIEV05 | EV powertrain and ancillary diagnosis; battery competence is separately scoped | Occupational standard; not a step-by-step test procedure |
| S3 | UK NOS IMIEV10 | Separate competence for HV battery diagnosis, testing and condition assessment | Occupational standard; not a universal battery threshold reference |

- [S1 — HSE: Electric and hybrid vehicles](https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm)
- [S2 — IMIEV05: Diagnose and rectify faults in an EV powertrain and ancillary systems](https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems)
- [S3 — IMIEV10: Diagnose, test and rectify faults in EV high-voltage batteries](https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries)

</details>

<details>
<summary><strong>Vehicle system fundamentals</strong> — component functions and energy flow</summary>

| ID | Source | Relevance | Limitation |
|---|---|---|---|
| S4 | NHTSA — Electric and Hybrid Vehicles | General descriptions of inverter, DC-DC converter and EV system functions | General educational overview; not UK legal guidance |
| S5 | Advanced Propulsion Centre UK — Power electronics onboard electric vehicles | OBC, inverter and DC-DC converter roles | Industry overview; example ratings are not vehicle specifications |
| S6 | US DOE — Vehicle-Grid Integration Assessment Report (January 2025) | Battery, inverter, motor, regeneration, DC-DC and thermal-system relationships | System-level report; not an OEM diagnostic procedure |

- [S4 — NHTSA: Electric and Hybrid Vehicles](https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles)
- [S5 — APC UK: Power Electronics Value Chain Insight Report](https://www.apcuk.co.uk/wp-content/uploads/2023/02/Power-Electronics-Value-Chain-Insight-report.pdf)
- [S6 — US DOE: Vehicle-Grid Integration Assessment Report](https://www.energy.gov/sites/default/files/2025-01/Vehicle_Grid_Integration_Asseessment_Report_01162025.pdf)

</details>

<details>
<summary><strong>Image and component evidence</strong> — relevance and provenance standard</summary>

The current learning proof uses original AutoLogic Academy vector illustrations where a visual is needed to explain component location or system function. The vehicle cutaway and front-compartment plate in Module 02 show components in approximate installed context; the thermal illustration in Module 07 shows representative thermal components in vehicle context. These drawings are generic and must not be used as OEM parts-location, wiring, isolation or service diagrams.

No third-party component photographs are included in this proof. The previous draft's loosely related component photographs were removed because they did not consistently show the named part installed in its vehicle context. The image register records the current visual assets and the acceptance criteria for any future photography.

See [IMAGE_CREDITS.md](IMAGE_CREDITS.md) for the asset register and visual QA requirements.



## 12. Module QA record

**Checks performed during drafting**

- Scope explicitly restricted to BEVs; hybrid and fuel-cell architectures are not silently merged into the module.
- Energy conversion is distinguished from control/status communication.
- AC charging through the OBC is distinguished from DC rapid charging, where conversion is principally external.
- Regeneration is represented as energy flowing from the motor/generator through the inverter towards the battery, subject to acceptance limits.
- The 12 V system and HV-to-LV conversion are included as essential dependencies.
- Thermal management and vehicle-network/control dependencies are included without asserting one universal layout.
- No universal cell-voltage, insulation, temperature, contactor or charging thresholds are invented.
- No generic HV isolation or live-test procedure is provided.
- Diagnostic table language is explicitly framed as hypotheses, not component verdicts.
- Sources are identified with their intended evidential role and limitations.

**Outstanding release work**

- Independent technical review of each detailed diagnostic procedure against vehicle-specific OEM information before publication.
- Add original, technically reviewed vector illustrations: energy-flow architecture, AC/DC charge-path comparison, HV/LV domain boundary and control/data relationships.
- Build the diagnostic equipment capability matrix and source-verification log.
- Develop evidenced case studies; any synthetic cases must be labelled synthetic and never presented as workshop history.
- Accessibility, mobile rendering and final editorial QA.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.** This is a structured technical learning draft. Its safety boundary and source trail are in place, but it is not a complete EV diagnostic product.
