/* AutoLogic Academy shared vehicle context — session-only MVP.
 * No registration/VIN lookup is claimed or performed by this module.
 * Automated UK registration lookup requires an authorised DVLA data service.
 */
(() => {
  "use strict";
  const KEY = "autologic.vehicle-context.v1";
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (_) { return null; } };
  const write = value => { try { sessionStorage.setItem(KEY, JSON.stringify(value)); return true; } catch (_) { return false; } };
  const clean = value => String(value || "").trim().slice(0, 80);
  const validVin = value => /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);
  const validUkReg = value => /^[A-Z]{2}[0-9]{2}\s?[A-Z]{3}$/i.test(value) || /^[A-Z][0-9]{1,3}\s?[A-Z]{3}$/i.test(value) || /^[A-Z]{3}\s?[0-9]{1,3}[A-Z]$/i.test(value);
  const current = read() || {
    schema_version: 1, vehicle_id: (crypto.randomUUID ? crypto.randomUUID() : "veh-" + Date.now()),
    identity: { registration: "", vin: "", make: "", model: "", year: "", engine: "", engine_code: "", fuel_type: "", transmission: "", drivetrain: "" },
    verification: { source: "customer-entered", status: "unverified", confirmed_by_customer: false },
    diagnostic_session: { session_id: (crypto.randomUUID ? crypto.randomUUID() : "session-" + Date.now()), selected_systems: [], fault_codes: [], symptoms: [], test_results: [], repair_options: [], parts_references: [] }
  };
  const identity = current.identity || {};
  const root = document.querySelector("main") || document.body;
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
      .al-vstatus{font-size:12px;color:#d4e4eb}.al-vnotice{border-left:3px solid #e8bd68;padding-left:9px}
      @media(max-width:600px){.al-vehicle-context{margin:12px;padding:13px}}
    </style>
    <h2 id="al-vehicle-title">Your vehicle record</h2>
    <p>Enter a registration or VIN, then confirm the vehicle details. This first release stores your record in this browser session and shares it with the connected AutoLogic tools.</p>
    <div class="al-vgrid">
      <label>UK registration<input id="al-reg" maxlength="8" autocomplete="off" placeholder="AB12 CDE"></label>
      <label>VIN<input id="al-vin" maxlength="17" autocomplete="off" placeholder="17-character VIN"></label>
      <label>Make<input id="al-make" maxlength="40" placeholder="e.g. Ford"></label>
      <label>Model<input id="al-model" maxlength="50" placeholder="e.g. Focus"></label>
      <label>Year<input id="al-year" inputmode="numeric" maxlength="4" placeholder="e.g. 2018"></label>
      <label>Engine / variant<input id="al-engine" maxlength="60" placeholder="e.g. 1.5 TDCi"></label>
      <label>Fuel type<select id="al-fuel"><option value="">Select if known</option><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option><option>Other / unsure</option></select></label>
    </div>
    <div class="al-vactions"><button type="button" id="al-dvla-lookup">Test DVLA registration (UAT)</button><button type="button" id="al-save">Save and confirm vehicle</button><span class="al-vstatus" id="al-vstatus" role="status" aria-live="polite"></span></div>
    <div id="al-dvla-result" class="al-vnotice" role="status" aria-live="polite" hidden></div>
    <p class="al-vnotice">DVLA lookup is currently restricted to the UAT test service. It does not retrieve live vehicle records. Confirm any returned test data before saving the vehicle record.</p>
  `;
  root.insertBefore(panel, root.firstChild);
  const set = (id, value) => { const el = panel.querySelector("#" + id); if (el) el.value = value || ""; };
  set("al-reg", identity.registration); set("al-vin", identity.vin); set("al-make", identity.make);
  set("al-model", identity.model); set("al-year", identity.year); set("al-engine", identity.engine); set("al-fuel", identity.fuel_type);
  // Reuse the shared vehicle record in the symptom checker rather than asking twice.
  [["make", identity.make], ["model", identity.model], ["year", identity.year], ["fuel", identity.fuel_type]].forEach(([id, value]) => {
    const field = document.getElementById(id); if (field && value && !field.value) field.value = value;
  });
  panel.querySelector("#al-dvla-lookup").addEventListener("click", async () => {
    const registrationNumber = clean(panel.querySelector("#al-reg").value).toUpperCase().replace(/\s+/g, "");
    const result = panel.querySelector("#al-dvla-result");
    const button = panel.querySelector("#al-dvla-lookup");
    result.hidden = false;
    result.textContent = "";
    if (!registrationNumber || !validUkReg(registrationNumber)) {
      result.textContent = "Enter a correctly formatted UK registration before running the UAT test.";
      return;
    }
    const endpoint = "https://autologic-dvla-ves-proxy.autologic-academy.workers.dev/api/vehicle-enquiry";
    button.disabled = true;
    result.textContent = "Contacting DVLA UAT…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ registrationNumber })
      });
      let data;
      try { data = await response.json(); }
      catch (_) { data = { error: "The Worker returned an unreadable response." }; }
      if (!response.ok) {
        result.textContent = "DVLA UAT test failed (HTTP " + response.status + "): " +
          (data.error || "No diagnostic message was supplied.");
        return;
      }
      const vehicle = data.vehicle || {};
      if (vehicle.make) panel.querySelector("#al-make").value = vehicle.make;
      if (vehicle.yearOfManufacture) panel.querySelector("#al-year").value = String(vehicle.yearOfManufacture);
      if (vehicle.fuelType) {
        const fuel = panel.querySelector("#al-fuel");
        const match = Array.from(fuel.options).find(option =>
          option.value.toLowerCase() === String(vehicle.fuelType).toLowerCase() ||
          option.text.toLowerCase() === String(vehicle.fuelType).toLowerCase());
        if (match) fuel.value = match.value;
      }
      const returned = Object.entries(vehicle).map(([key, value]) => key + ": " + value).join(" · ");
      result.textContent = "DVLA UAT returned HTTP 200. " +
        (returned || "The service returned a successful response without the expected vehicle fields.") +
        " — UAT test data only. Check and confirm the details before saving.";
    } catch (_) {
      result.textContent = "The browser could not complete the request. Check the Worker deployment and its allowed website origin.";
    } finally {
      button.disabled = false;
    }
  });
  panel.querySelector("#al-save").addEventListener("click", () => {
    const registration = clean(panel.querySelector("#al-reg").value).toUpperCase();
    const vin = clean(panel.querySelector("#al-vin").value).toUpperCase();
    if (!registration && !vin) { panel.querySelector("#al-vstatus").textContent = "Enter a registration or VIN to create the vehicle record."; return; }
    if (registration && !validUkReg(registration)) { panel.querySelector("#al-vstatus").textContent = "Check the UK registration format, or enter the VIN instead."; return; }
    if (vin && !validVin(vin)) { panel.querySelector("#al-vstatus").textContent = "A VIN should contain 17 characters (excluding I, O and Q)."; return; }
    const next = read() || current;
    const assistantValues = id => document.getElementById(id)?.value || "";
    next.identity = {
      registration, vin, make: clean(panel.querySelector("#al-make").value || assistantValues("make")), model: clean(panel.querySelector("#al-model").value || assistantValues("model")),
      year: clean(panel.querySelector("#al-year").value || assistantValues("year")), engine: clean(panel.querySelector("#al-engine").value),
      engine_code: next.identity?.engine_code || "", fuel_type: clean(panel.querySelector("#al-fuel").value || assistantValues("fuel")),
      transmission: next.identity?.transmission || "", drivetrain: next.identity?.drivetrain || ""
    };
    next.verification = { source: "customer-entered", status: "customer-confirmed-details", confirmed_by_customer: true };
    if (!write(next)) { panel.querySelector("#al-vstatus").textContent = "Could not save in this browser session."; return; }
    panel.querySelector("#al-vstatus").textContent = "Vehicle record saved for this browser session. The details are now available to connected tools.";
    document.dispatchEvent(new CustomEvent("autologic:vehicle-context-updated", { detail: next }));
  });
  const saved = read();
  if (saved?.verification?.confirmed_by_customer) panel.querySelector("#al-vstatus").textContent = "A confirmed vehicle record is available in this browser session.";
  window.AutoLogicVehicleContext = {
    get: () => read(),
    updateDiagnostic: patch => { const v = read() || current; v.diagnostic_session = { ...v.diagnostic_session, ...patch }; write(v); return v; },
    clear: () => { try { sessionStorage.removeItem(KEY); } catch (_) {} }
  };
})();
