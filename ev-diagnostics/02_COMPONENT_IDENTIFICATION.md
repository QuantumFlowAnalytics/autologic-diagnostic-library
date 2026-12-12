# 02 — BEV component identification and function

**Status:** Engineering learning module — draft for technical review  
**Scope:** Generic battery electric vehicle component forms. Component packaging, integration, location, connector design and terminology vary by manufacturer and model.  
**Image standard:** The illustration shows component families in approximate installed positions within a complete vehicle. It is an original educational vector drawing, not an OEM photograph, not to scale and not a VIN-specific parts-location guide.

![Generic battery-electric vehicle cutaway showing major components in approximate installed positions](assets/bev-component-identification.svg)


## 1. How to use the component plate

Use the plate to recognise broad component families before opening the correct vehicle-specific service information. It is not sufficient to identify a component by casing shape alone. Confirm the vehicle, part number, connector arrangement, mounting location and OEM component description.

The Advanced Propulsion Centre UK identifies three principal power-electronic component families in BEVs: inverter, HV-to-LV DC-DC converter and on-board charger (OBC). It notes that the inverter may be standalone or integrated with the electric motor into an electric drive unit. The component plate therefore shows conceptual assemblies, not a promise that every vehicle contains seven separate housings.

## 1A. Reading the in-vehicle illustration

The cutaway and front-compartment detail place the main component families in their vehicle context rather than presenting disconnected bench-top assemblies. The front-compartment drawing is a representative front-drive example, not a universal packaging arrangement:

- **Traction battery:** shown beneath the passenger floor, between the axles.
- **Front electric drive unit:** shown at the front axle, mechanically connected to the driven wheels.
- **Rear electric drive unit:** shown as an optional second drive unit; not every BEV has one.
- **Inverter / motor control:** shown adjacent to or integrated with the drive unit.
- **OBC and DC–DC power electronics:** shown in the front compartment as a representative packaging arrangement; they may be separate, combined or located elsewhere.
- **12 V auxiliary battery:** shown in a representative front-compartment position; actual location varies.
- **Charge inlet:** shown in a rear-quarter body panel.
- **Orange HV cable routes:** conceptual only. They are not a wiring diagram, connector pinout or safe probing guide.

The illustration is designed to teach component recognition and broad packaging relationships. It must never be used to identify an exact component location, access route, fastener, cable route or isolation point on a real vehicle. Use the VIN-specific OEM parts catalogue, workshop information and high-voltage safety procedure.

![Representative front-compartment layout showing power electronics, electric drive unit, low-voltage battery and thermal components in installed context](assets/bev-front-compartment-installed.svg)

## 2. Component reference cards

### A. Traction battery pack

**Primary function:** stores electrical energy for propulsion and supports other HV consumers where the architecture provides for them.

**Recognisable external features:** large underfloor or chassis-mounted enclosure on many passenger BEVs; structural casing; sealed joints; HV and low-voltage interfaces; cooling connections on liquid-managed designs. These are common clues, not universal rules.

**Related systems:** battery management, contactor and pre-charge arrangements, HV distribution, thermal management, crash protection, charging and vehicle control.

**Diagnostic evidence to seek:** BMS DTCs and status, reported cell/module voltage and temperature data where supported, SoC, charge/discharge power limits, isolation-monitor status where exposed, contactor/pre-charge status, thermal data and relevant event history.

**Do not infer:** pack condition from external appearance, a single SoH percentage, a generic cell-voltage spread or a generic insulation value. Use OEM definitions, test conditions and limits.

### B. Traction inverter

**Primary function:** converts battery-side DC into controlled electrical output for the traction motor; during regeneration it controls conversion in the opposite energy direction.

**Recognisable external features:** sealed power-electronics enclosure, cooling provisions, HV DC connections and motor phase connections; often integrated into an electric drive unit.

**Related systems:** HV battery/distribution, motor position feedback, phase-current sensing, VCU torque requests, thermal management and network communications.

**Diagnostic evidence to seek:** DTC context, inverter enable/status, requested and actual torque where available, DC-link and phase-related parameters exposed by OEM tools, motor position/speed data, temperature and supply conditions.

**Do not infer:** inverter failure solely from a motor-related DTC, reduced torque or a no-READY condition. Rule out LV supply, interlock, HV availability, motor feedback, cooling and control dependencies using OEM procedures.

### C. Traction motor / generator

**Primary function:** converts electrical energy into mechanical torque during propulsion and mechanical energy into electrical energy during regenerative operation.

**Common families:** permanent-magnet synchronous, induction/asynchronous and other manufacturer-specific machine designs. A generic guide must not assume one rotor, stator, winding or position-sensor arrangement.

**Recognisable external features:** cylindrical or integrated drive-unit housing, shaft/output arrangement, cooling connections and HV phase connections. The motor may not be externally separable from the inverter and reduction gear.

**Diagnostic evidence to seek:** motor speed and position feedback, temperature, torque request/actual values, phase-related fault context, resolver/encoder or sensor plausibility where fitted, and mechanical noise/vibration evidence.

**Do not infer:** a motor winding or rotor fault from a generic inverter DTC. Identify the motor topology and OEM test procedure first.

### D. Reduction gear / differential

**Primary function:** reduces motor speed and transmits torque to the driven wheels; a differential distributes torque between driven wheels where fitted.

**Recognisable external features:** gear casing, input/output shafts, driveshaft interfaces and lubricant service points where applicable. Some designs integrate motor, inverter and reduction gear into one drive unit.

**Diagnostic evidence to seek:** noise correlated with speed/load, lubricant condition where OEM inspection is specified, bearing/play checks using approved methods, leaks, shaft/driveshaft condition and drivetrain DTC context.

**Do not infer:** every whine is an electrical motor fault. Separate electromagnetic, gear-mesh, bearing, tyre and other rotating-noise hypotheses.

### E. On-board charger (OBC)

**Primary function:** converts incoming AC charging power into DC for the traction battery during AC charging.

**Recognisable external features:** sealed power-electronics housing, AC input and HV DC output interfaces, low-voltage/control connector and often liquid cooling. May be integrated with DC-DC or other power electronics.

**Diagnostic evidence to seek:** EVSE compatibility and supply status, charge-session records, AC input state, OBC status/faults, requested/actual charging power, temperatures, communication and OEM guided tests.

**Diagnostic split:** if DC charging operates but AC charging does not, the AC inlet path, OBC, AC sensing/protection, control and communication become relevant hypotheses. This is not proof that the OBC is defective.

### F. HV-to-LV DC-DC converter

**Primary function:** converts energy from the HV bus to the vehicle's low-voltage network and supports auxiliary battery charging, according to the vehicle's design.

**Recognisable external features:** sealed electronic module, HV input, LV output, control/network connector and cooling features on liquid-cooled units. May be integrated into a combined power-electronics assembly.

**Diagnostic evidence to seek:** LV battery state, DC-DC enable/status, commanded and measured LV output under specified conditions, load behaviour, temperature, DTCs, wake/sleep history and power/ground integrity.

**Diagnostic split:** repeated LV battery discharge or unstable LV supply can arise from the LV battery, DC-DC operation, wiring/grounds, vehicle wake/sleep behaviour or parasitic loads. Do not replace the converter without evidence.

### G. Charge inlet

**Primary function:** provides the physical interface between the vehicle and the charging equipment. Inlets may support AC only or combined AC/DC charging.

**Recognisable external features:** charge flap/door, connector cavity, contact arrangement, locking mechanism, seals and low-voltage proximity/control contacts. Connector format and pin function vary by market and vehicle.

**Diagnostic evidence to seek:** physical condition, water ingress or contamination, locking/actuator status, charge-port temperature data where available, EVSE status, pilot/proximity or digital communication status as applicable, and OEM DTCs.

**Do not infer:** pin functions from connector appearance. Use the exact vehicle and inlet specification; never probe HV contacts as a generic diagnostic exercise.

## 3. Component integration — important design variation

A component family does not guarantee a separate physical box. Examples include:

- inverter and motor integrated into an electric drive unit;
- OBC and DC-DC converter integrated into a combined charging/power-electronics module;
- multiple traction motors and inverters on dual-motor vehicles;
- battery junction/distribution functions integrated into the pack or a separate assembly.

The APC UK report gives a useful high-level overview of inverter, DC-DC and OBC functions and notes inverter integration with the electric motor. Its example power and voltage ratings are industry context only; they must not be used as pass/fail values for a vehicle.

## 4. Identification workflow for a real vehicle

1. Record VIN, model year, market, variant and drive configuration.
2. Obtain the manufacturer's parts catalogue and service information for that exact vehicle.
3. Compare component name, OEM part number, assembly number and connector arrangement.
4. Establish whether the part is standalone or integrated into a larger assembly.
5. Locate the component using the OEM location diagram; do not use a generic illustration to infer its location.
6. Identify whether the diagnostic task is LV, HV-aware observation or HV work requiring appropriately trained and authorised personnel.
7. Record the evidence and source used to identify the component.

## 5. Diagnostic reasoning matrix

| Reported issue | Relevant component families | Evidence before replacement |
|---|---|---|
| No READY | LV battery, DC-DC, BMS, HV distribution, inverter, VCU and network | Full scan, LV condition, wake-up state, DTC status, OEM READY-state procedure |
| Reduced propulsion | Battery/BMS, inverter, motor, cooling and drivetrain | Battery power limits, torque request/actual, temperatures, motor feedback, DTC context |
| AC charge failure | Charge inlet, OBC, EVSE/supply, control and communication | Compatible supply/session evidence, OBC status, inlet/lock status, OEM tests |
| DC charge failure | Charge inlet, HV switching, BMS, charging communication and thermal system | EVSE session, charge request/limits, battery temperature, status and OEM test plan |
| LV battery discharge | LV battery, DC-DC, wiring/grounds, wake/sleep and parasitic loads | Battery test, DC-DC status, specified output/load test, sleep-current evidence |
| Drivetrain whine | Motor, reduction gear, bearings, driveshafts and tyres | Speed/load correlation, acoustic/mechanical evidence, OEM inspection and scan context |

## 6. Image provenance and limitations

The in-vehicle component-location and front-compartment illustrations are original AutoLogic Academy vector drawings. They contain no third-party photographs and no OEM branding. They are explicitly labelled generic and approximate. Their purpose is to explain where component families may be packaged, not to show a particular make or model.

The thermal-management vehicle illustration used in Module 07 is also an original vector drawing. It shows representative component locations and conceptual thermal paths only. It is not a coolant plumbing diagram or refrigerant schematic.

For any future photographic addition, require all of the following before inclusion:

- the photograph visibly depicts the named part in the stated vehicle context;
- the caption accurately describes what is visible and does not imply an unsupported location or function;
- creator/rights holder, original source URL and reuse licence are verified;
- the licence permits the intended commercial distribution;
- any crop, annotation or other modification is recorded;
- the exact asset is checked in the final PDF and offline package.

**Visual acceptance rule:** no disconnected machinery, generic industrial equipment, unrelated workshop photographs or decorative stock imagery. Every image must directly teach vehicle component location, system arrangement, inspection context or diagnostic evidence.

Candidate technical references:

- Advanced Propulsion Centre UK, *Power electronics onboard electric vehicles* (February 2023): https://www.apcuk.co.uk/wp-content/uploads/2023/02/Power-Electronics-Value-Chain-Insight-report.pdf
- UK NOS IMIEV05: https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- UK NOS IMIEV10: https://www.ukstandards.org.uk/en/nos-finder/IMIEV10/diagnose%2C-test-and-rectify-faults-in-electric-vehicle-high-voltage-batteries

## 7. QA and release status

**Checks performed during drafting**

- Seven component families are individually identified and described.
- Component function is separated from physical packaging.
- Integration caveats are explicit.
- Diagnostic evidence is framed as information to obtain, not a universal test sequence.
- No generic electrical thresholds, pinouts or live HV test instructions are supplied.
- The component illustrations show major component families in approximate vehicle-installed positions, including a representative front-compartment arrangement.
- The illustrations are explicitly labelled generic and non-OEM.
- No unrelated or third-party machinery photographs are used.
- Image acceptance criteria are defined for future photographic additions.

**Outstanding before customer publication**

- Add real vehicle-context photographs only where they are clearly relevant, correctly captioned and commercially reusable.
- Add model-specific examples only where OEM documentation is available and permitted.
- Independently review detailed test procedures and safety statements.
- Integrate the component cards into the academy's responsive tabbed interface and test on mobile.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
