# 02 — BEV component identification and function

**Status:** Engineering learning module — draft for technical review  
**Scope:** Generic battery electric vehicle component forms. Component packaging, integration, location, connector design and terminology vary by manufacturer and model.  
**Image key:** The accompanying SVG is a generic educational illustration, not a collection of OEM photographs and not a vehicle-specific parts-location guide.

![Generic BEV component identification plate](assets/bev-component-identification.svg)

## 1. How to use the component plate

Use the plate to recognise broad component families before opening the correct vehicle-specific service information. It is not sufficient to identify a component by casing shape alone. Confirm the vehicle, part number, connector arrangement, mounting location and OEM component description.

The Advanced Propulsion Centre UK identifies three principal power-electronic component families in BEVs: inverter, HV-to-LV DC-DC converter and on-board charger (OBC). It notes that the inverter may be standalone or integrated with the electric motor into an electric drive unit. The component plate therefore shows conceptual assemblies, not a promise that every vehicle contains seven separate housings.

## 1A. Verified physical component photograph

The photograph below is a real, open electric-drive assembly. It is useful for recognising the physical construction of an electric motor, including the rotor/stator region and surrounding mechanical housing. It must **not** be described as a standalone inverter photograph: the image does not establish that the inverter is visible.

![Photograph of an electric motor / drive assembly with internal components visible](https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Inverter_motor_gearbox_1.jpg/960px-Inverter_motor_gearbox_1.jpg)

**Image credit:** RudolfSimon, “Inverter motor gearbox 1.jpg”, 23 May 2023, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Original file record and licence](https://commons.wikimedia.org/wiki/File:Inverter_motor_gearbox_1.jpg). The image may be reused with attribution and share-alike compliance; any adaptation must be identified as modified.

## 1B. Additional verified component photographs

The following photographs broaden physical recognition beyond the open motor/drive assembly above. Captions describe only what the source image actually shows; they do not imply a universal component layout.

### Traction battery pack

![Photograph of an electric vehicle traction battery pack assembly](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Battery_pack_of_an_EV.jpg/960px-Battery_pack_of_an_EV.jpg)

**Image credit:** Mugel2110, “Battery pack of an EV.jpg”, 4 May 2023, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Original file record and licence](https://commons.wikimedia.org/wiki/File:Battery_pack_of_an_EV.jpg). This is a battery-pack assembly photograph, not an internal cell-level repair guide.

### Integrated electric axle drive

![Photograph of an integrated electric axle drive containing motor, inverter and reducer](https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Vitesco_Technologies_EMR3.jpg/960px-Vitesco_Technologies_EMR3.jpg)

**Image credit:** Caprolactam123, “Vitesco Technologies EMR3.jpg”, 20 September 2021, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Original file record and licence](https://commons.wikimedia.org/wiki/File:Vitesco_Technologies_EMR3.jpg). The source describes an integrated motor, inverter and reducer assembly; it is not three separate component photographs.

### Reduction gear

![Photograph of a two-speed reduction gearbox from a Daihatsu Mira EV](https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Reduction_gear_of_Daihatsu_Mira_EV.JPG/1024px-Reduction_gear_of_Daihatsu_Mira_EV.JPG)

**Image credit:** Tokumeigakarinoaoshima, “Reduction gear of Daihatsu Mira EV.JPG”, 8 November 2012, Wikimedia Commons, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Original file record](https://commons.wikimedia.org/wiki/File:Reduction_gear_of_Daihatsu_Mira_EV.JPG). This is a two-speed reduction gear photographed for a Daihatsu Mira EV; it is not a universal BEV reducer design.

### Vehicle charging inlet

![Photograph of an electric vehicle charging inlet with a charging connector inserted](https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Electric_Vehicle_Charging_Port.jpg/960px-Electric_Vehicle_Charging_Port.jpg)

**Image credit:** Esthee2010, “Electric Vehicle Charging Port.jpg”, 22 October 2025, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Original file record and licence](https://commons.wikimedia.org/wiki/File:Electric_Vehicle_Charging_Port.jpg). Connector format and pin arrangement remain vehicle-specific.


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

The labelled component plate in `assets/bev-component-identification.svg` is an original generic vector illustration created for this learning module. It is intentionally schematic and is not a photograph of real OEM parts. It must be labelled as an illustration wherever shown.

The current development preview includes a separate, attributed set of five real component photographs. Before publication, confirm that every photograph remains paired with its exact caption, depicted assembly scope, source URL, licence and attribution in both the PDF and offline package. Add further photographs only where they materially improve component recognition and the reuse rights can be verified. Every image record must include:

- exact depicted component and assembly context;
- creator/rights holder;
- original source URL;
- licence or written permission and attribution requirements;
- whether the image is generic, supplier-specific or vehicle-specific;
- date checked and any technical caveat.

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
- The component illustration is explicitly labelled generic and non-OEM.
- Image licensing requirements are defined for future photographic additions.

**Outstanding before customer publication**

- Add properly licensed real component photographs or obtain permission from rights holders.
- Add model-specific examples only where OEM documentation is available and permitted.
- Independently review detailed test procedures and safety statements.
- Integrate the component cards into the academy's responsive tabbed interface and test on mobile.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
