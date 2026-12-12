# 11 — EV diagnostic evidence, measurement integrity and technical reporting

**Status:** Engineering learning module — draft for technical review  
**Scope:** Evidence quality, diagnostic measurement context, uncertainty management and professional reporting for BEV fault investigation. This is not an OEM test procedure or instruction for live HV measurement.

## 1. The purpose of a diagnostic record

A diagnostic report should allow another competent technician to understand:
- what the customer reported;
- which vehicle and software configuration was examined;
- what condition the vehicle was in;
- what was observed and measured;
- which tool and information sources were used;
- what the evidence supports and does not support;
- why the next test was selected;
- how the repair outcome was verified.

A fault-code printout alone rarely provides that chain of reasoning.

## 2. Four categories of diagnostic statement

Keep these categories separate in notes, reports and case studies.

| Category | Meaning | Example wording |
|---|---|---|
| Observation | What was seen, heard or reported | “The vehicle displayed a reduced-power warning after the customer requested rapid charging.” |
| Measurement | A recorded value with units, conditions and source | “The scan tool reported battery inlet temperature X °C at timestamp Y, with the vehicle in state Z.” |
| Inference | An explanation that is consistent with available evidence but not yet proven | “The temperature difference may be consistent with unequal thermal response or sensor plausibility error.” |
| Confirmed cause | A cause supported by a discriminating test and appropriate verification | “The OEM-directed test identified the specified component fault; post-repair checks under the original conditions confirmed the concern was resolved.” |

Never promote an inference to a confirmed cause merely because it is plausible.

## 3. Measurement integrity

A numerical value is only meaningful when its context is known. Record:
- parameter name exactly as displayed or defined by the OEM;
- units and scaling;
- ECU/source of the value;
- timestamp and time basis;
- vehicle state and operating mode;
- ambient and relevant thermal conditions;
- SoC and charge/discharge context where relevant;
- diagnostic tool, software and VCI version;
- whether the value is measured, calculated, commanded, requested or estimated;
- sample rate, filtering or refresh limitations where known.

Do not compare values from different vehicles, tools or data definitions as if they were interchangeable.

## 4. Scan data and DTC preservation

Before clearing codes or changing configuration, preserve available evidence in accordance with the OEM procedure:
- complete vehicle scan and ECU identification;
- DTC text, status, occurrence counter and timestamps where available;
- freeze-frame or event records where supported;
- ECU software/calibration identification;
- network/module availability;
- relevant live-data snapshots or recordings;
- customer conditions and exact warning messages.

A DTC is evidence that a monitor or controller detected a defined condition. It is not, by itself, proof that the named component has failed.

## 5. Test selection and hypothesis control

For each hypothesis, record:
1. What evidence supports it?
2. What evidence contradicts it?
3. What alternative explanation remains?
4. What test would distinguish the alternatives?
5. Is the test supported by OEM information and within the technician's competence?
6. What result would change the diagnostic direction?

Prefer a discriminating test over repeating broad scans or replacing parts speculatively.

## 6. Repair verification

A report is incomplete if it stops at “part replaced” or “code cleared”. Verification should compare the original complaint conditions with the post-repair evidence, within the limits of safe and appropriate operation.

Record:
- work performed and parts/software changed;
- OEM procedure or technical information used;
- post-repair scan and relevant ECU status;
- repeat measurement conditions;
- whether the original symptom was reproduced or absent under comparable conditions;
- remaining limitations or intermittent behaviour;
- customer handover information.

Do not deliberately reproduce a potentially unsafe thermal, isolation or battery-damage condition.

## 7. Suggested case-report structure

### Vehicle and job identity
- VIN or securely stored job reference;
- make, model, model year, market and powertrain;
- ECU/software identity where relevant;
- date, mileage and customer concern.

### Initial condition
- warning messages and driver observations;
- vehicle state, SoC and relevant environmental conditions;
- damage, water ingress or prior repair history if known;
- complete pre-clear scan and tool identification.

### Diagnostic investigation
- evidence table with units, timestamps and source;
- hypotheses and alternatives;
- tests selected and rationale;
- OEM source references and applicable revision;
- safety/competence boundary and any escalation.

### Finding and rectification
- confirmed cause or unresolved status;
- repair or configuration action;
- post-repair evidence and verification;
- residual limitations.

### Conclusion
Use one of:
- **Confirmed:** evidence and verification support the cause.
- **Probable:** evidence supports the explanation but confirmation is incomplete.
- **Unresolved:** available evidence does not distinguish the hypotheses.
- **Not reproduced:** the reported symptom was not observed under the documented conditions.

## 8. Privacy, security and customer data

Diagnostic exports may contain VINs, location/time information, driver profiles, telematics records, account identifiers or other personal/customer data. Use approved storage and sharing procedures. Remove or mask identifying data from training examples unless there is a lawful, documented basis and appropriate permission to publish it.

Do not upload vehicle security credentials, access tokens, immobiliser data or other secrets into training materials.


## 9. Worked synthetic evidence record — from scan observation to defensible report

**Training example only:** fictional vehicle, tool output and events. No real VIN, customer record, OEM data or repair outcome is represented.

### Initial record

| Field | Training entry |
|---|---|
| Vehicle | Fictional BEV, model/variant not specified |
| Customer concern | Intermittent failure to enter READY after parking |
| Tool | Fictional multi-system diagnostic platform; software and VCI versions recorded in the training job file |
| Initial state | Vehicle awake; READY request not accepted |
| Scan observation | Gateway and several ECUs contain historic communication/undervoltage DTCs |
| LV evidence | Tool-reported LV voltage is low during the failed wake event; units and timestamp are recorded |
| DC–DC evidence | Converter status reads “not enabled”; vehicle enable prerequisite is not shown as satisfied |
| Repeat | After approved LV support, one repeat wake reaches READY; this is one successful repeat only |

### Correct evidence classification

- **Observation:** the vehicle did not enter READY during the first documented attempt.
- **Measurement:** the diagnostic tool recorded an LV voltage value at a stated timestamp and operating state. The tool source, units and refresh limitations must accompany the value.
- **Inference:** LV supply instability or wake/enable sequencing may explain the initial event and the converter's inactive status.
- **Not confirmed:** an auxiliary battery defect as the sole cause, a DC–DC converter defect, or a permanent repair.

### Example professional conclusion

“The initial capture recorded an unsuccessful READY request, low tool-reported LV supply voltage and historic communication/undervoltage events across multiple controllers. The DC–DC converter was reported not enabled while the vehicle's enable prerequisite was not satisfied. Following approved LV support, one repeat wake reached READY. These observations support further investigation of LV battery condition, vehicle wake/sleep behaviour and converter enable conditions. They do not establish a DC–DC converter failure or prove that the underlying concern is permanently resolved. Further testing must follow the exact vehicle manufacturer's diagnostic procedure.”

### Why this report is defensible

It records what happened, identifies the source and state of the measurement, explains the leading hypothesis and explicitly states what remains unproven. It does not convert a single successful repeat into proof of repair.

### Learner task

Rewrite the example as a concise customer-facing report. Preserve all four evidence categories, avoid unsupported component verdicts and state the next OEM-directed investigation.


## 9. QA and release status

**Checks performed during drafting**
- Observation, measurement, inference and confirmed cause are explicitly separated.
- Units, timestamps, source ECU and operating state are required context.
- DTCs are not presented as component verdicts.
- Verification is distinguished from code clearing or parts replacement.
- Customer privacy and security-sensitive information are addressed.
- No live HV measurement procedure is supplied.

**Outstanding before customer publication**
- Printable evidence worksheet created; complete privacy review and anonymised example before release.
- Review privacy wording against current UK data-protection requirements.
- Independent workshop-practice review.
- Confirm report template works in the final PDF and offline package.

**Release decision: NOT APPROVED FOR CUSTOMER PUBLICATION YET.**
