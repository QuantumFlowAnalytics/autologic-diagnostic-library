# EV Diagnostics — image and illustration register

**Status:** Development edition — 12 December 2026. This register describes the visual assets included in the current technical-review proof.

## 1. Visual acceptance standard

Every image in the learning resource must directly support the technical subject beside it. The visual standard is:

- Prefer components shown installed in the vehicle or in their correct system context.
- Use functional diagrams where a photograph cannot reliably explain an electrical or thermal relationship.
- Do not use unrelated machinery, disconnected industrial equipment, decorative stock imagery or photographs whose subject does not match the caption.
- Do not imply that a generic illustration is an OEM component-location guide.
- Never use a generic diagram to infer an actual vehicle's cable route, connector pinout, service point, HV isolation point, pipework or repair procedure.
- Any future photograph must be checked for exact subject relevance, accurate caption, provenance and commercial reuse rights before inclusion.

## 2. Original AutoLogic Academy vector illustrations

### BEV functional electrical architecture
- **Asset:** `assets/bev-functional-electrical-architecture.svg`
- **Use:** Module 01 — BEV architecture and energy flow.
- **Content:** Functional diagram showing the high-level relationship between traction battery, HV distribution, inverter/drive unit, charging path, DC–DC conversion and low-voltage systems.
- **Purpose:** Explain energy conversion and system relationships before vehicle-specific diagnosis.
- **Limitations:** Functional architecture only; not an OEM wiring diagram, exact HV cable route, connector pinout or isolation instruction.

### Component identification and installed locations
- **Asset:** `assets/bev-component-identification.svg`
- **Use:** Module 02 — component identification.
- **Content:** Generic side cutaway of a BEV showing the underfloor traction battery, front and optional rear electric drive units, inverter/motor-control region, front-compartment power electronics, 12 V auxiliary battery, charge inlet and conceptual orange HV cable route.
- **Purpose:** Teach component families in approximate vehicle-installed context.
- **Limitations:** Not to scale; generic packaging; not OEM-specific; no exact cable route, part location, access or isolation guidance.

### Front-compartment installed component detail
- **Asset:** `assets/bev-front-compartment-installed.svg`
- **Use:** Module 02 — component identification.
- **Content:** Representative top-down front-compartment illustration showing radiator, front electric drive unit, inverter/controller, combined OBC/DC–DC module, 12 V auxiliary battery, coolant reservoir and pump.
- **Purpose:** Help learners understand installed packaging and component relationships in a front-drive BEV example.
- **Limitations:** Illustrative packaging only; not universal, not to scale and not a parts-location, access, wiring or isolation guide.

### Thermal-management components in vehicle context
- **Asset:** `assets/bev-thermal-management-circuits.svg`
- **Use:** Module 07 — thermal-management diagnosis.
- **Content:** Generic vehicle cutaway showing front heat exchanger, reservoir, pump/valve, battery cooling interface, chiller/heat exchanger, cabin HVAC and drive-unit thermal interface, with conceptual thermal paths.
- **Purpose:** Show where thermal components may sit in the vehicle and how thermal subsystems can relate.
- **Limitations:** Not a coolant plumbing diagram or refrigerant schematic. Path colours are explanatory only; no universal circuit layout is implied.

### Battery monitoring and HV distribution
- **Asset:** `assets/bev-battery-monitoring-distribution.svg`
- **Use:** Module 04 — HV battery and BMS diagnostic reasoning.
- **Content:** Functional system diagram of cell groups, monitoring, battery junction and vehicle HV distribution.
- **Purpose:** Explain monitoring and power-distribution relationships.
- **Limitations:** Functional representation, not an internal pack repair diagram, OEM wiring diagram or live-test instruction.

### Traction drivetrain power flow
- **Asset:** `assets/bev-traction-drivetrain-powerflow.svg`
- **Use:** Module 06 — inverter, motor and drivetrain diagnosis.
- **Content:** Functional energy path from battery DC through inverter, motor and reduction gearing to the driven wheels, including regenerative energy return.
- **Purpose:** Explain propulsion and regeneration energy conversion.
- **Limitations:** Functional diagram, not a physical component-location or OEM wiring diagram.

### AC and DC charging paths
- **Asset:** `assets/bev-ac-dc-charging-paths.svg`
- **Use:** Module 05 — charging systems and diagnosis.
- **Content:** Side-by-side functional comparison of AC charging through the vehicle OBC and DC charging through the vehicle's DC charging path.
- **Purpose:** Prevent confusion between the OBC conversion path and external DC EVSE conversion.
- **Limitations:** Functional representation; exact contactors, power electronics, communication and interlock implementation are vehicle-specific.

### Thermal relationship concept map
- **Asset:** `assets/thermal-management-concept.svg`
- **Use:** Retained development source; not embedded in the current PDF proof.
- **Content:** Abstract thermal-system relationship map.
- **Purpose:** Supporting source artwork only.
- **Limitations:** Not a vehicle layout or plumbing diagram.

## 3. Third-party photographs

**No third-party photographs are included in the revised technical-review proof.**

The previous proof contained Wikimedia Commons photographs of loose drive assemblies, battery assemblies, a charging inlet and a reduction gear. Those images have been removed from the customer-facing learning flow because several did not show the component installed in its vehicle context and therefore did not meet the required visual teaching standard. The source records are intentionally not carried forward as credits for images that are no longer used.

## 4. Pre-publication image QA

Before any future photograph or illustration is approved:

1. Verify that the visible subject is the component named in the caption.
2. Verify whether it is installed in a vehicle, shown as a removed component, or presented as a functional diagram.
3. State that context accurately in the caption.
4. Check the image at final PDF size for legibility and relevance.
5. Confirm rights, licence, attribution and commercial reuse permission.
6. Confirm that no labels or arrows imply an unsupported OEM-specific location or function.
7. Check that the PDF and offline learning package contain the same approved asset.
8. Record the asset filename, version, source, rights and date checked.

**Release rule:** Any image that fails relevance, technical-caption or rights review must be removed rather than retained as decoration.
