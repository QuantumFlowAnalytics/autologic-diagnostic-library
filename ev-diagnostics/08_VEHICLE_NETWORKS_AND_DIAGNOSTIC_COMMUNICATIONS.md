# 08 — Vehicle networks and diagnostic communications in BEVs

**Status:** Engineering learning module — draft for technical review  
**Scope:** Diagnostic communication concepts relevant to BEVs, including CAN, CAN FD, automotive Ethernet, UDS and DoIP. This is not a vehicle-specific network topology, wiring diagram, security-access guide or programming procedure.

## 1. Why network knowledge matters

A BEV depends on coordinated control between battery, vehicle, inverter, charging, thermal, braking, steering and body systems. A fault in one ECU, its supply or its communication path can create symptoms or DTCs in several other modules.

The first task is to distinguish:
- a genuine component/system fault;
- an ECU supply or ground problem;
- a network physical-layer or wiring issue;
- a communication configuration or gateway issue;
- a diagnostic-tool coverage or session issue;
- a software, coding or security-access restriction.

A scan tool reporting “no communication” does not, by itself, prove that an ECU has failed.

## 2. Network technologies — keep the layers separate

### CAN and CAN FD

CAN is a serial vehicle-network technology. ISO 11898-1:2024 specifies the CAN data-link layer and physical coding sublayer. The standard includes Classic CAN, CAN FD and CAN XL frame-format options; the presence of this standard does not mean a particular vehicle implements every option.

CAN FD supports a higher data-phase bit rate and longer payloads than Classical CAN, subject to controller, transceiver, network and vehicle implementation. **Do not confuse CAN FD with CAN XL:** ISO 11898-1:2024 treats Classic CAN, CAN FD and CAN XL as distinct frame-format implementation options. Its extended data field of up to 2048 bytes applies to CAN XL, not to CAN FD. A vehicle or VCI supporting CAN FD must not therefore be assumed to support CAN XL.

### Automotive Ethernet

Ethernet is used in some vehicle architectures for higher-bandwidth communication and diagnostics. Physical media, speeds, topology, wake-up and security arrangements are implementation-specific. Do not assume an Ethernet-capable diagnostic connector means every ECU is reachable directly.

### LIN and other networks

LIN may be used for lower-cost local control functions. Other vehicle-specific buses and point-to-point links may also exist. A BEV may use several network types connected through central gateways or domain controllers.

## 3. UDS — diagnostic application services

ISO 14229-1:2026 specifies data-link-independent requirements for diagnostic communication services. The ISO abstract describes functions including reading vehicle identification and real-time sensor data, reading/clearing diagnostic information, controlling actuators and starting/stopping routines.

Important distinction: UDS defines diagnostic service behaviour at the application layer. It does not provide a universal list of every OEM data identifier, routine, security policy, scaling rule or repair procedure.

A scan tool may therefore support the UDS protocol but still lack:
- the correct OEM ECU address and variant;
- proprietary data identifiers (DIDs);
- manufacturer-specific routine definitions;
- the required security authorisation;
- correct session and timing handling;
- software/calibration compatibility;
- a licence or online account for protected functions.

## 4. DoIP — diagnostics over IP

ISO 13400 defines diagnostic communication over Internet Protocol (DoIP), but the individual parts have different scopes. ISO 13400-2:2025 specifies DoIP transport and network-layer services, including secured and unsecured IP communication using TCP/UDP, vehicle discovery and routing through the vehicle gateway. ISO 13400-4:2016 specifies the Ethernet-based high-speed diagnostic connector and its electrical/contact requirements; it is not the DoIP transport protocol. Neither standard means that all vehicle communications use IP, nor proves that a particular vehicle supports DoIP. ISO lists Part 2:2025 as published but to be revised, with a replacement project under development; recheck the edition at publication.

DoIP availability depends on the vehicle, gateway, connector, network and diagnostic tool. The existence of an Ethernet connector or an Ethernet-capable VCI does not prove that a particular ECU supports the required DoIP route.

## 5. Diagnostic access hierarchy

| Layer | What it describes | Example diagnostic question |
|---|---|---|
| Physical / electrical | Wiring, connector, transceiver, supply, termination and signal integrity | Is the network physically capable of communication? |
| Data link / network transport | CAN/CAN FD, Ethernet, addressing, routing and transport | Can the tester reach the target ECU over the required network? |
| Diagnostic application | UDS services and diagnostic sessions | Does the ECU support the requested diagnostic service? |
| OEM data definition | DIDs, DTC text, scaling, routines and test conditions | What does this parameter or routine mean on this exact vehicle? |
| Security / authorisation | Access permissions, authentication and protected operations | Is the tool and operator authorised for this function? |

A fault at one layer can be misdiagnosed as a fault at another. Record exactly which layer has been demonstrated to work or fail.

## 6. Network-related symptom reasoning

### A. Several ECUs report communication faults

Capture:
- complete scan with ECU identities and timestamps;
- which modules are missing versus reporting secondary communication DTCs;
- LV supply and ground evidence;
- gateway and network-management status where available;
- recent battery disconnection, repair, water ingress, collision or software events.

Consider a shared power/ground issue, gateway state, network segment, wiring/connector damage, software/configuration or a genuine ECU fault. Do not replace multiple modules based only on a list of communication DTCs.

### B. One ECU does not communicate

Confirm correct vehicle identification, diagnostic address, tool coverage, ignition/wake state, gateway route and ECU supply before concluding the ECU has failed. Follow OEM procedures for network and circuit testing.

### C. Communication is intermittent

Correlate the failure with vibration, temperature, moisture, charging, wake/sleep transition, electrical load and time. Preserve event logs and note whether other modules fail at the same time.

### D. Diagnostic tool connects to some systems but not EV systems

Check tool coverage by exact model/year/ECU, software version, VCI capability, required network interface, licence, online authorisation and supported diagnostic session. A successful generic OBD connection is not proof of full EV-system access.

## 7. Evidence-led network workflow

1. Identify exact vehicle, model year, variant, ECU list and network architecture from OEM information.
2. Preserve the complete scan and note all modules that respond and do not respond.
3. Record tool, VCI, software, licence and connection method.
4. Establish LV supply, grounds and vehicle wake state using OEM procedures.
5. Determine whether the issue is isolated to one ECU, one network segment or multiple domains.
6. Review gateway, network-management and relevant ECU status data where available.
7. Confirm network technology and physical-layer requirements from the wiring/service information.
8. Use only approved OEM network test methods and appropriately rated equipment.
9. Separate physical-layer, transport, diagnostic-session, data-definition and security hypotheses.
10. Confirm the fault and validate after repair using the OEM procedure.

## 8. Tool capability and security boundaries

Diagnostic communication may include reading data, clearing DTCs, controlling actuators, running routines and programming-related functions. These operations have different risks and permissions.

This module does not provide security bypasses, seed/key algorithms, credential extraction, gateway circumvention, immobiliser defeat, firmware modification or instructions to perform protected operations. Use authorised OEM or tool-provider access and follow the vehicle manufacturer's approved procedures.

## 9. Source register

- **S1 — ISO 11898-1:2024:** CAN data-link layer and physical coding sublayer; frame-format options. https://www.iso.org/standard/86384.html
- **S2 — ISO 14229-1:2026:** UDS diagnostic communication services and application-layer scope. https://www.iso.org/standard/87962.html
- **S3 — ISO 13400-2:2025:** DoIP transport protocol and network-layer services; published June 2025. ISO currently marks it as to be revised and lists a replacement project under development. https://www.iso.org/standard/13400-2
- **S4 — ISO 13400-4:2016:** Ethernet-based high-speed diagnostic connector requirements only; reviewed and confirmed by ISO in October 2026. https://www.iso.org/standard/57317.html
- **S5 — ITU-T X.1381 (03/2023):** security guidance for Ethernet-based in-vehicle networks; describes UDS over DoIP/IP transport. https://www.itu.int/rec/T-REC-X.1381-202303-I
- **S6 — CAN in Automation, CAN Dictionary v1.3 (2026):** CAN, CAN FD, CAN XL and higher-layer protocol context. https://www.can-cia.org/fileadmin/cia/documents/brochures/can_dictionary_v13_2026.pdf


## 10. Synthetic network case — primary supply event or network fault?

**Training exercise only:** the vehicle, modules, timestamps and DTC descriptions are fictional. The example is not an OEM scan, network topology or test specification.

### Customer concern

Several warning messages appeared after a failed wake-up. The vehicle entered READY on a later attempt.

### Synthetic scan extract

| Time | Module | Training observation | Status in this example |
|---|---|---|---|
| 08:14:02 | Gateway | LV supply event recorded | Historic |
| 08:14:03 | ABS/ESC | Undervoltage event | Historic |
| 08:14:03 | Steering controller | Missing message from ABS/ESC | Historic |
| 08:14:04 | Thermal controller | Lost communication with gateway | Historic |
| 08:14:04 | BMS | ECU responds; no active network DTC | Current communication confirmed |
| 08:18:30 | Full rescan after approved LV support | Gateway, ABS/ESC, steering and thermal controllers respond | No matching communication event recurs in this single repeat |

### Evidence interpretation

1. Several events are time-correlated, but the DTCs originate from different modules and do not all describe the same failure.
2. The gateway and ABS/ESC undervoltage records provide a plausible shared supply-related explanation.
3. The steering missing-message event may be secondary to ABS/ESC availability; it does not independently prove a steering ECU or CAN wiring fault.
4. The thermal-controller communication event needs its own source, network path and timestamp context.
5. A successful later scan is useful evidence, but one repeat does not prove the fault is permanently resolved or that every network segment is fault-free.

### Competing hypotheses

- **H1 — Shared LV supply disturbance:** supported by the time-correlated undervoltage records; needs supply/battery evidence under the OEM test conditions.
- **H2 — Gateway or network-segment issue:** remains possible; needs exact topology, gateway status and OEM-directed checks.
- **H3 — Individual ECU or local wiring fault:** not excluded; needs evidence local to the affected ECU/segment.
- **H4 — Tool/session limitation:** must be considered if the missing-module pattern changes with interface, route, software or authorisation.

### Learner task

Classify each DTC as a supply event, missing-message symptom or unresolved communication event. Identify which evidence would discriminate H1 from H2. Explain why replacing the steering controller would be unjustified from this extract.

**Training conclusion:** the evidence prioritises investigation of shared supply and wake-state conditions before treating each secondary communication DTC as an independent ECU failure. No confirmed root cause is established.

## 11. Network-layer map — what has actually been demonstrated?

The following conceptual sequence is a diagnostic reasoning aid, not a physical vehicle topology. Real vehicles may combine, omit or implement these layers differently.

1. **Physical/electrical layer:** wiring, connector, transceiver, power/ground and signal integrity.
2. **Data-link and transport:** CAN/CAN FD or Ethernet/DoIP transport and routing.
3. **Diagnostic application:** supported UDS service, session and timing.
4. **OEM data definition:** ECU-specific DIDs, DTC details, scaling, routines and preconditions.
5. **Authorisation:** required permissions, account, security access and tool licence.

A successful result at one layer does not prove the next layer is available. For example, an ECU may respond to identification while a requested DID is unsupported or access-restricted.


## 12A. Evidence classification for communication results

Record the observed layer and outcome separately. For example:
- **Physical/network path not established:** the tester did not demonstrate a working route to the target ECU. This does not, by itself, identify the cause.
- **ECU identified:** the ECU responded sufficiently for identification; this does not prove that all diagnostic services or data are available.
- **Service unavailable/rejected:** the requested diagnostic service was not completed. Check ECU support, session, addressing, timing, prerequisites and authorisation before assigning cause.
- **Data item unavailable:** the requested DID or parameter was not returned; its definition and support must be checked for the exact ECU/software.
- **Access restricted:** the ECU/tool reported an access or authorisation restriction. Do not describe this as a physical network fault.
- **Confirmed unsupported:** use only when applicable OEM or tool-provider documentation establishes non-support for the exact configuration.

Keep “not tested”, “not attempted”, “no response”, “rejected” and “confirmed unsupported” distinct in reports. They describe different evidence states.

## 12. QA and release status

**Checks performed during drafting**

- CAN, CAN FD, Ethernet, UDS and DoIP are separated by function/layer.
- ISO 14229 is described as diagnostic application services, not a universal OEM data catalogue.
- A tool's protocol support is not equated with complete vehicle coverage.
- Communication DTCs are treated as evidence requiring correlation, not ECU verdicts.
- Security and protected-operation boundaries are explicit.
- No network pinout, security bypass, credential or programming instructions are supplied.

**Outstanding before customer publication**

- Add a reviewed network-layer visual with CAN/CAN FD/Ethernet/UDS/DoIP boundaries.
- Verify the existing Section 10 synthetic scan example and Section 11 layer map against the evidence-classification rules in Section 12A.
- Verify vehicle-specific network examples against permitted OEM service information.
- Technical review of security and diagnostic-access wording.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
