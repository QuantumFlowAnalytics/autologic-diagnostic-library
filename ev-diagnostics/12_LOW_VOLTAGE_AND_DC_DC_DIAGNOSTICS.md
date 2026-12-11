# 12 — Low-voltage supply and DC–DC converter diagnosis in BEVs

**Status:** Engineering learning module — draft for technical review  
**Scope:** 12 V and other low-voltage vehicle networks, DC–DC conversion and wake/sleep behaviour in BEVs. System voltage, battery chemistry, converter topology and control strategy vary by vehicle. This is not a live test, HV isolation, wiring repair or OEM procedure.

## 1. Why the low-voltage system matters

A BEV still relies on a low-voltage electrical network to power control units, contactors and control electronics, vehicle access, body systems, network gateways and wake-up functions. The exact loads and architecture vary.

A healthy traction battery does not guarantee that the vehicle can wake, communicate or enter READY if the low-voltage system is unstable. Conversely, a discharged 12 V battery may be a consequence of a vehicle that is not entering its expected sleep state.

The diagnostic task is to establish whether the low-voltage battery is the primary fault, a secondary effect or one part of a wider supply/wake-up problem.

## 2. DC–DC converter function

The DC–DC converter transfers energy from the traction-battery HV domain to the vehicle's low-voltage electrical network when the vehicle's control strategy permits. It commonly supports LV loads and replenishes the auxiliary battery.

The converter may be integrated with other power-electronic assemblies or packaged separately. Control, enable conditions, output regulation, current capability, thermal strategy and diagnostic parameters are vehicle-specific.

**Important distinction:** the DC–DC converter is not the same component as the onboard AC charger. The OBC converts AC charging input for the traction battery; the DC–DC converter supports the low-voltage network from the HV system.

## 3. Low-voltage battery technologies

Vehicles may use lead-acid, AGM, EFB, lithium-based or other auxiliary battery technologies depending on design and model year. Chemistry, nominal voltage, capacity, monitoring sensors, battery management and replacement registration requirements must be confirmed for the exact vehicle.

Do not apply a generic battery test or charging method to an unknown chemistry. Follow OEM battery test and replacement procedures, including any required registration, configuration or energy-management reset.

## 4. Wake-up, READY and sleep states

A BEV's low-voltage network may pass through multiple states, such as sleep, partial wake, network wake, charging wake and READY. Modules may wake in response to access, charging, telematics, scheduled conditioning, diagnostic activity or other vehicle events.

A vehicle that remains awake can draw energy from its LV battery. A repeated low-voltage discharge may therefore involve:
- battery condition or capacity;
- DC–DC converter operation or enable strategy;
- a module or network that does not enter expected sleep;
- repeated wake-up events;
- accessory or aftermarket equipment;
- wiring, grounds or supply distribution;
- software or configuration.

The presence of activity after shutdown does not automatically prove a parasitic drain. Some vehicles intentionally remain active for a defined period or wake periodically.

## 5. Evidence to capture

| Evidence | Diagnostic value | Important limitation |
|---|---|---|
| LV battery technology and OEM specification | Establishes the correct battery/test criteria | Chemistry and requirements are model-specific |
| Battery test result and conditions | Helps assess state of charge and condition | A single test may not explain why it discharged |
| DC–DC status and enable state | Shows reported operating state | A command/status is not proof of physical output capability |
| LV system voltage/current data | Helps correlate supply with vehicle state | Sensor location, scaling and refresh rate vary |
| READY / charging / sleep state | Provides operating context | State names and transitions are OEM-specific |
| Gateway and ECU wake status | Helps identify repeated activity | Not every module or wake reason is exposed |
| DTCs and timestamps | Correlates supply, communication and control events | Historic secondary DTCs may remain after a transient event |
| Accessory/repair history | Identifies recent changes | Absence of known changes does not rule out a load |

## 6. Symptom-led diagnostic reasoning

### A. Vehicle will not wake or enter READY

Consider LV battery condition, supply distribution, grounds, wake-up commands, gateway status, interlocks and OEM enable conditions. Preserve the complete scan and identify which ECUs respond. Do not assume the traction battery is defective.

### B. LV battery repeatedly discharged while parked

Establish battery condition first, then establish whether the vehicle entered the expected sleep state. Review wake-up history, network activity, accessories, telematics and recent repairs. Only use current measurement or sleep-current procedures specified by the OEM and within the technician's competence.

### C. Low-voltage warning while driving or charging

Correlate the warning with DC–DC status, vehicle operating state, LV supply data, load, temperature and DTC timestamps. Consider converter enable/control, LV battery condition, wiring/supply distribution and monitoring-sensor plausibility.

### D. Multiple communication DTCs after low-voltage event

Group DTCs by timestamp and module. Compare undervoltage records, missing modules and gateway events. A common LV supply issue may explain multiple secondary DTCs, but confirm that faults do not recur after the correct OEM battery and vehicle-state procedures.

## 7. Evidence-led workflow

1. Identify exact vehicle, auxiliary battery chemistry/specification, DC–DC architecture and software level.
2. Preserve the customer concern, warning messages and complete pre-clear scan.
3. Record the vehicle state at the time of each observation: asleep, waking, READY, charging or shutdown.
4. Test the LV battery using the exact OEM method and correct equipment for its chemistry.
5. Review relevant LV supply, ground, fuse/distribution and monitoring data using OEM information.
6. Capture DC–DC enable/status, output-related parameters and DTC context where available.
7. Establish expected sleep/wake timing and identify repeated wake events from supported vehicle data.
8. Consider accessories, telematics, recent repairs and configuration changes.
9. Separate battery condition, converter, supply distribution, wake/sleep, network and software hypotheses.
10. Follow OEM-directed tests; do not infer converter failure from a low battery alone.
11. Confirm the cause with repeatable evidence and OEM post-repair checks.
12. Document remaining uncertainty and whether the customer concern has been resolved under the original conditions.

## 8. Safety and competence boundary

This module does not provide live electrical test steps, HV isolation, prove-dead, connector probing, converter removal or repair. The DC–DC converter interfaces with the HV system even though its output supports the LV network. Follow the exact OEM procedure and required training, authorisation, equipment and workplace controls for any physical work.

For unstable or damaged vehicles, follow site emergency and escalation procedures. Do not treat a low-voltage warning as evidence that the HV system is safe.

## 9. Source register

- **S1 — HSE: Electric and hybrid vehicles:** UK workplace safety, retained electrical energy and vehicle-specific procedures. https://www.hse.gov.uk/mvr/topics/electric-hybrid.htm
- **S2 — UK NOS IMIEV05:** diagnosis and rectification of EV powertrain and ancillary-system faults. https://www.ukstandards.org.uk/en/nos-finder/IMIEV05/diagnose-and-rectify-faults-in-an-electric-vehicle-powertrain-and-ancillary-systems
- **S3 — NHTSA: Electric and Hybrid Vehicles:** overview of traction battery, inverter, motor and DC–DC converter functions. https://www.nhtsa.gov/vehicle-safety/electric-and-hybrid-vehicles
- **S4 — ISO 14229-1:2026:** UDS diagnostic communication services; parameter and service definitions remain subject to vehicle/OEM implementation. https://www.iso.org/standard/87962.html

## 10. QA and release status

**Checks performed during drafting**

- DC–DC converter and OBC roles are distinguished.
- Low-voltage faults are treated as possible primary causes or secondary effects.
- Battery chemistry and OEM test requirements are not assumed universal.
- Wake/sleep behaviour is treated as vehicle-specific.
- Converter status is not equated with proven physical output.
- No generic live test, HV isolation, prove-dead or repair procedure is supplied.

**Outstanding before customer publication**

- Verify selected vehicle examples against permitted OEM service information.
- Add a synthetic wake/sleep event timeline and LV supply correlation exercise.
- Add a clear low-voltage/DC–DC relationship diagram.
- Independent safety and technical review.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
