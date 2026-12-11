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

CAN FD supports a higher data-phase bit rate and longer payloads than Classical CAN, subject to controller, transceiver, network and vehicle implementation.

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

ISO 13400 defines diagnostic communication over Internet Protocol (DoIP). It enables diagnostic messages to be transported over IP/Ethernet in supported vehicle architectures. It is not a synonym for all automotive Ethernet traffic and does not mean all vehicle communications use IP.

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
- **S3 — ISO 13400-4:2016:** Ethernet-based high-speed diagnostic data-link connector; confirmed current following 2026 review. https://www.iso.org/standard/57317.html
- **S4 — ITU-T X.1381 (2023):** security guidance for Ethernet-based in-vehicle networks; describes UDS over DoIP/IP transport. https://www.itu.int/rec/T-REC-X.1381-202303-I
- **S5 — CAN in Automation, CAN Dictionary v1.3 (2026):** CAN, CAN FD, CAN XL and higher-layer protocol context. https://www.can-cia.org/fileadmin/cia/documents/brochures/can_dictionary_v13_2026.pdf

## 10. QA and release status

**Checks performed during drafting**

- CAN, CAN FD, Ethernet, UDS and DoIP are separated by function/layer.
- ISO 14229 is described as diagnostic application services, not a universal OEM data catalogue.
- A tool's protocol support is not equated with complete vehicle coverage.
- Communication DTCs are treated as evidence requiring correlation, not ECU verdicts.
- Security and protected-operation boundaries are explicit.
- No network pinout, security bypass, credential or programming instructions are supplied.

**Outstanding before customer publication**

- Add a reviewed network-layer visual with CAN/CAN FD/Ethernet/UDS/DoIP boundaries.
- Add synthetic scan examples showing primary versus secondary communication DTCs.
- Verify vehicle-specific network examples against permitted OEM service information.
- Technical review of security and diagnostic-access wording.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
