/* AutoLogic Academy shared vehicle context.
 * Vehicle data remains browser-session only in this release.
 * DVLA lookup is enabled only when a tested server-side proxy endpoint is configured.
 */
(() => {
  "use strict";
  const KEY = "autologic.vehicle-context.v1";
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (_) { return null; } };
  const write = value => { try { sessionStorage.setItem(KEY, JSON.stringify(value)); return true; } catch (_) { return false; } };
  const clean = value => String(value || "").trim().slice(0, 80);
  const validVin = value => /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);
  const validUkReg = value => /^[A-Z0-9]{1,8}$/i.test(String(value || "").replace(/\s+/g, ""));
  const makeId = prefix => (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") ? crypto.randomUUID() : prefix + Date.now();
  const current = read() || {
    schema_version: 1, vehicle_id: makeId("veh-"),
    identity: { registration: "", vin: "", make: "", model: "", year: "", engine: "", engine_code: "", fuel_type: "", transmission: "", drivetrain: "", engine_capacity_cc: "", colour: "" },
    verification: { source: "customer-entered", status: "unverified", confirmed_by_customer: false },
    diagnostic_session: { session_id: makeId("session-"), selected_systems: [], fault_codes: [], symptoms: [], test_results: [], repair_options: [], parts_references: [] }
  };
  const identity = current.identity || {};
  const root = document.querySelector("main") || document.body;
  const endpoint = String(window.AUTOLOGIC_DVLA_ENDPOINT || "").trim();
  const panel = document.createElement("section");
  panel.className = "al-vehicle-context";
  panel.setAttribute("aria-labelledby", "al-vehicle-title");
  panel.innerHTML = `
    <style>
      .al-vehicle-context{margin:16px auto;padding:16px;max-width:1100px;background:#102331;color:#f4f8fb;border:1px solid #31536a;border-radius:12px;font:15px/1.5 system-ui,Arial,sans-serif}
      .al-vehicle-context h2{font-size:19px;margin:0 0 6px}.al-vehicle-context p{margin:5px 0 12px;color:#c4d4dd;font-size:13px}
      .al-vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px}
      .al-vgrid label{display:block;font-size:12px;font-weight:700;color:#d4e4eb}
      .al-vgrid input,.al-vgrid select{display:block;width:100%;min-height:40px;margin-top:4px;padding:8px;border:1px solid #668093;border-radius:6px;background:#07131d;color:#fff;font:inherit}
      .al-vactions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
      .al-vactions button{min-height:40px;padding:8px 14px;border:0;border-radius:7px;background:#b9ed62;color:#07131d;font-weight:800;cursor:pointer}
      .al-vactions button.secondary{background:#d4e4eb;color:#07131d}
      .al-vactions button:disabled{opacity:.65;cursor:wait}
      .al-vstatus{font-size:12px;color:#d4e4eb}.al-vnotice{border-left:3px solid #e8bd68;padding-left:9px}
      @media(max-width:600px){.al-vehicle-context{margin:12px;padding:13px}}
    </style>
    <h2 id="al-vehicle-title">Your vehicle record</h2>
    <p>Enter a registration or VIN, then confirm the vehicle details. This release stores your record in this browser session and shares it with connected AutoLogic tools.</p>
    <div class="al-vgrid">
      <label>UK registration<input id="al-reg" maxlength="8" autocomplete="off" placeholder="AB12 CDE"></label>
      <label>VIN<input id="al-vin" maxlength="17" autocomplete="off" placeholder="17-character VIN"></label>
      <label>Make<input id="al-make" maxlength="40" placeholder="e.g. Ford"></label>
      <label>Model<input id="al-model" maxlength="50" placeholder="e.g. Focus"></label>
      <label>Year<input id="al-year" inputmode="numeric" maxlength="4" placeholder="e.g. 2018"></label>
      <label>Engine / variant<input id="al-engine" maxlength="60" placeholder="e.g. 1.5 TDCi"></label>
      <label>Fuel type<select id="al-fuel"><option value="">Select if known</option><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option><option>Other / unsure</option></select></label>
      <label>Engine capacity (cc)<input id="al-capacity" inputmode="numeric" maxlength="5" placeholder="DVLA value if available"></label>
      <label>Colour<input id="al-colour" maxlength="30" placeholder="DVLA value if available"></label>
    </div>
    <div class="al-vactions">
      <button type="button" class="secondary" id="al-lookup" ${endpoint ? "" : "hidden"}>Look up registration</button>
      <button type="button" id="al-save">Save and confirm vehicle</button>
      <span class="al-vstatus" id="al-vstatus" role="status" aria-live="polite"></span>
    </div>
    <p class="al-vnotice">A DVLA lookup can return registration-based details such as make, year, fuel type and engine capacity. It does not establish the exact model, engine code, ECU, transmission, drivetrain or parts compatibility. Confirm the returned details against the vehicle. VIN entry is not decoded by this tool.</p>
  `;
  root.insertBefore(panel, root.firstChild);
  const field = id => panel.querySelector("#" + id);
  const set = (id, value) => { const el = field(id); if (el) el.value = value || ""; };
  set("al-reg", identity.registration); set("al-vin", identity.vin); set("al-make", identity.make);
  set("al-model", identity.model); set("al-year", identity.year); set("al-engine", identity.engine);
  set("al-fuel", identity.fuel_type); set("al-capacity", identity.engine_capacity_cc); set("al-colour", identity.colour);
  [["make", identity.make], ["model", identity.model], ["year", identity.year], ["fuel", identity.fuel_type]].forEach(([id, value]) => {
    const el = document.getElementById(id); if (el && value && !el.value) el.value = value;
  });

  let dvlaLookup = null;
  field("al-lookup").addEventListener("click", async () => {
    if (!endpoint) return;
    const registrationNumber = clean(field("al-reg").value).toUpperCase().replace(/\s+/g, "");
    if (!validUkReg(registrationNumber)) {
      field("al-vstatus").textContent = "Enter a registration using letters and numbers only.";
      return;
    }
    let target;
    try { target = new URL(endpoint); } catch (_) {
      field("al-vstatus").textContent = "The vehicle lookup service is not configured correctly.";
      return;
    }
    if (target.protocol !== "https:") {
      field("al-vstatus").textContent = "The vehicle lookup service must use HTTPS.";
      return;
    }
    const button = field("al-lookup");
    button.disabled = true;
    field("al-vstatus").textContent = "Contacting the vehicle enquiry service...";
    try {
      const response = await fetch(target.href, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationNumber }),
        cache: "no-store",
        credentials: "omit"
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error || "Vehicle lookup failed. Please try again.");
      const v = result?.vehicle;
      if (!v || !v.make) throw new Error("The service returned no usable vehicle details.");
      set("al-reg", v.registrationNumber || registrationNumber);
      set("al-make", v.make || "");
      set("al-year", v.yearOfManufacture || "");
      set("al-fuel", v.fuelType ? String(v.fuelType).toLowerCase().replace(/^./, c => c.toUpperCase()) : "");
      set("al-capacity", v.engineCapacity || "");
      set("al-colour", v.colour || "");
      // Preserve provenance only while every DVLA-returned field remains unchanged.
      dvlaLookup = {
        source: "dvla-ves",
        environment: result.environment || "unknown",
        retrieved_at: new Date().toISOString(),
        registration_number: registrationNumber,
        returned_values: Object.fromEntries(
          ["al-reg", "al-make", "al-year", "al-fuel", "al-capacity", "al-colour"]
            .map(id => [id, clean(field(id).value).toUpperCase()])
        )
      };
      field("al-vstatus").textContent = "DVLA data received. Check it against the vehicle, then select Save and confirm vehicle. Model and engine code remain unverified.";
    } catch (error) {
      dvlaLookup = null;
      field("al-vstatus").textContent = error.message || "Vehicle lookup failed. You can enter details manually.";
    } finally {
      button.disabled = false;
    }
  });

  ["al-reg", "al-make", "al-year", "al-fuel", "al-capacity", "al-colour"].forEach(id => {
    field(id).addEventListener("input", () => {
      if (!dvlaLookup) return;
      const currentValue = clean(field(id).value).toUpperCase();
      if (currentValue !== dvlaLookup.returned_values[id]) {
        dvlaLookup = null;
        field("al-vstatus").textContent = "A DVLA-returned field was changed. The record will be treated as customer-entered unless you perform a fresh lookup.";
      }
    });
    field(id).addEventListener("change", () => {
      if (!dvlaLookup) return;
      const currentValue = clean(field(id).value).toUpperCase();
      if (currentValue !== dvlaLookup.returned_values[id]) {
        dvlaLookup = null;
        field("al-vstatus").textContent = "A DVLA-returned field was changed. The record will be treated as customer-entered unless you perform a fresh lookup.";
      }
    });
  });

  field("al-save").addEventListener("click", () => {
    const registration = clean(field("al-reg").value).toUpperCase().replace(/\s+/g, "");
    const vin = clean(field("al-vin").value).toUpperCase();
    if (!registration && !vin) { field("al-vstatus").textContent = "Enter a registration or VIN to create the vehicle record."; return; }
    if (registration && !validUkReg(registration)) { field("al-vstatus").textContent = "Check the registration format, or enter the VIN instead."; return; }
    if (vin && !validVin(vin)) { field("al-vstatus").textContent = "A VIN should contain 17 characters (excluding I, O and Q)."; return; }
    const next = read() || current;
    const assistantValue = id => document.getElementById(id)?.value || "";
    next.identity = {
      registration, vin,
      make: clean(field("al-make").value || assistantValue("make")),
      model: clean(field("al-model").value || assistantValue("model")),
      year: clean(field("al-year").value || assistantValue("year")),
      engine: clean(field("al-engine").value),
      engine_code: next.identity?.engine_code || "",
      fuel_type: clean(field("al-fuel").value || assistantValue("fuel")),
      engine_capacity_cc: clean(field("al-capacity").value),
      colour: clean(field("al-colour").value),
      transmission: next.identity?.transmission || "",
      drivetrain: next.identity?.drivetrain || ""
    };
    const lookupMatchesRegistration = Boolean(
      dvlaLookup &&
      dvlaLookup.registration_number === registration &&
      ["al-reg", "al-make", "al-year", "al-fuel", "al-capacity", "al-colour"]
        .every(id => clean(field(id).value).toUpperCase() === dvlaLookup.returned_values[id])
    );
    next.verification = {
      source: lookupMatchesRegistration ? "dvla-ves" : "customer-entered",
      status: "customer-confirmed-details",
      confirmed_by_customer: true,
      ...(lookupMatchesRegistration ? dvlaLookup : {})
    };
    if (!write(next)) { field("al-vstatus").textContent = "Could not save in this browser session."; return; }
    field("al-vstatus").textContent = "Vehicle record saved for this browser session. DVLA provenance is retained where a lookup was completed.";
    document.dispatchEvent(new CustomEvent("autologic:vehicle-context-updated", { detail: next }));
  });
  const saved = read();
  if (saved?.verification?.confirmed_by_customer) field("al-vstatus").textContent = "A confirmed vehicle record is available in this browser session.";
  window.AutoLogicVehicleContext = {
    get: () => read(),
    updateDiagnostic: patch => { const v = read() || current; v.diagnostic_session = { ...v.diagnostic_session, ...patch }; write(v); return v; },
    clear: () => { try { sessionStorage.removeItem(KEY); } catch (_) {} }
  };
})();
