/* Trace Method shared vehicle context — registration lookup.
 * Registration lookups use the independent, authorised server proxy.
 * The existing DVLA Worker is not used or modified.
 */
(() => {
  "use strict";
  const KEY = "autologic.vehicle-context.v1";
  const HANDOFF = "tracemethod.diagnostic-handoff.v1";
  const clearHandoff = () => { try { sessionStorage.removeItem(HANDOFF); } catch (_) {} };
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (_) { return null; } };
  const write = value => { try { sessionStorage.setItem(KEY, JSON.stringify(value)); return true; } catch (_) { return false; } };
  const clean = value => String(value || "").trim().slice(0, 80);
  const validVin = value => /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);
  const normalizeReg = value => String(value || "").toUpperCase().replace(/\s+/g,"");
  const validUkReg = value => /^[A-Z0-9]{1,8}$/.test(normalizeReg(value));
  const current = read() || {
    schema_version: 1, vehicle_id: (crypto.randomUUID ? crypto.randomUUID() : "veh-" + Date.now()),
    identity: { registration: "", vin: "", make: "", model: "", year: "", engine: "", engine_code: "", fuel_type: "", transmission: "", drivetrain: "" },
    verification: { source: "customer-entered", status: "unverified", confirmed_by_customer: false },
    diagnostic_session: { session_id: (crypto.randomUUID ? crypto.randomUUID() : "session-" + Date.now()), selected_systems: [], fault_codes: [], symptoms: [], test_results: [], repair_options: [], parts_references: [] }
  };
  const identity = current.identity || {};
  const onEntry = /\/(?:vehicle-lookup|code-reader)(?:\/index\.html|\/?)$/.test(location.pathname);
  const onResult = /\/app(?:\/index\.html|\/?)$/.test(location.pathname);
  const root = document.querySelector("[data-vehicle-context-mount]") || document.querySelector("main") || document.body;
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
      .al-vstatus{font-size:14px;color:#e0edf4;display:block;min-height:1.5em}.al-vnotice{border-left:3px solid #e8bd68;padding-left:9px}
      .al-vlookup{margin:16px 0;padding:14px;border:1px solid #42657a;border-radius:9px;background:#091c29}.al-vlookup label{font-size:14px;font-weight:750;display:block}.al-vlookup-row{display:flex;gap:9px;align-items:stretch;margin-top:6px}.al-vlookup-row input{min-width:0;flex:1;min-height:48px;padding:8px;border:1px solid #668093;border-radius:6px;background:#07131d;color:#fff;font:800 18px system-ui;text-transform:uppercase}.al-vlookup-row button{min-height:48px;border:none;border-radius:7px;background:#35c7ed;color:#07131d;font-weight:850;padding:10px 14px;cursor:pointer}.al-vlookup-row button:disabled{opacity:.45;cursor:not-allowed}.al-vlookup p{margin-top:8px}.al-vgrid input,.al-vgrid select{box-sizing:border-box;min-width:0}.al-vmot{margin:14px 0;padding:12px 14px;background:#091c29;border:1px solid #31536a;border-radius:9px}.al-vmot a{color:#7ee6ff;text-decoration:underline}.al-vehicle-context [hidden]{display:none!important}.al-vlookup-row button:focus-visible,.al-vlookup-row input:focus-visible,.al-vactions button:focus-visible{outline:3px solid white;outline-offset:3px}
      .al-fault-entry{margin-top:14px;padding:14px;background:#091d29;border:2px solid #35c7ed;border-radius:10px}.al-fault-entry h3{margin:0 0 9px;font:800 17px system-ui;color:#e4fbff}.al-fault-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(125px,auto);gap:9px;align-items:end}.al-fault-row label{font-weight:700;display:block;min-width:0}.al-fault-row input{width:100%;min-width:0;min-height:46px;margin-top:4px;border:1px solid #86c6da;background:#040e17;border-radius:7px;color:#eafcff;padding:9px;font:800 20px system-ui;letter-spacing:.03em}.al-fault-row button{min-height:46px;border:0;border-radius:7px;background:#35c7ed;color:#07131d;font:800 16px system-ui;padding:9px 16px;cursor:pointer;min-width:0}.al-fault-entry input[type=radio],.al-fault-entry input[type=checkbox]{width:18px;min-width:18px;min-height:18px;height:18px;margin:0 5px 0 0;vertical-align:middle;accent-color:#35c7ed}.al-fault-origin{border:0;padding:8px 0;margin:2px 0;display:flex;flex-wrap:wrap;gap:6px 14px;min-width:0}.al-fault-origin legend{font-weight:650;font-size:13px;color:#c4d4dd}.al-fault-origin label,.al-fault-generic{font-size:14px;color:#f4f8fb}.al-fault-evidence{border-top:1px solid #31536a;padding:8px 0;margin-top:7px}.al-fault-evidence summary{cursor:pointer;font-weight:700;color:#c4d4dd}.al-fault-evidence .al-vgrid{margin-top:9px}.al-fault-evidence textarea{display:block;width:100%;min-height:44px;resize:vertical;margin-top:4px;padding:8px;border:1px solid #668093;border-radius:6px;background:#07131d;color:#fff;font:inherit}.al-fault-entry :focus-visible{outline:3px solid #fff;outline-offset:2px}#code-error{color:#ffbbb5;font-weight:700;min-height:1.2em;margin:6px 0}.al-result-editor{margin:0 0 12px;border:1px solid #31536a;border-radius:10px;background:#102331;color:#f4f8fb;padding:12px;overflow-wrap:anywhere}.al-result-editor>summary{cursor:pointer;font-weight:750;color:#aeefff}.al-result-editor .al-vehicle-context{margin:8px 0 0!important;border:0;padding:4px;max-width:100%}
      @media(max-width:600px){.al-fault-row{grid-template-columns:minmax(0,1fr)}.al-fault-row button{width:100%}.al-fault-entry{padding:11px}.al-fault-origin{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}}
      @media(max-width:390px){.al-vlookup-row{flex-wrap:wrap}.al-vlookup-row input,.al-vlookup-row button{flex:1 1 100%}.al-vgrid{grid-template-columns:1fr 1fr}.al-vgrid label{min-width:0}}
      @media(max-width:600px){.al-vehicle-context{margin:12px;padding:13px}}
    </style>
    <h2 id="al-vehicle-title">Your vehicle record</h2>
    <p>Enter a registration, a VIN or the known vehicle details manually, then confirm the record. This first release stores your record in this browser session and shares it with the connected Trace Method tools.</p>
    <div class="al-vlookup">
      <label for="al-reg">UK registration</label>
      <div class="al-vlookup-row"><input id="al-reg" maxlength="8" autocomplete="off" autocapitalize="characters" placeholder="AB12 CDE"><button type="button" id="al-find" disabled>Find vehicle</button></div>
      <p id="al-provider-text">Automatic lookup is unavailable on this page. Manual entry is always available.</p>
      <p><a href="https://getfreecarcheck.co.uk/privacy" target="_blank" rel="noopener noreferrer" style="color:#7ee6ff">Vehicle data provider privacy notice</a> · Registration lookups are metered by the provider.</p>
      <span class="al-vstatus" id="al-find-status" role="status" aria-live="polite"></span>
    </div>
    <div class="al-vgrid">
      <label>VIN<input id="al-vin" maxlength="17" autocomplete="off" placeholder="17-character VIN"></label>
      <label>Make<input id="al-make" maxlength="40" placeholder="e.g. Ford"></label>
      <label>Model<input id="al-model" maxlength="50" placeholder="e.g. Focus"></label>
      <label id="al-year-label">Year<input id="al-year" inputmode="numeric" maxlength="4" placeholder="e.g. 2018"></label>
      <label>Engine capacity / variant<input id="al-engine" maxlength="60" placeholder="e.g. 1.5 TDCi"></label>
      <label>Engine identifier (if known)<input id="al-engine-code" maxlength="24" placeholder="From vehicle or OEM records"></label>
      <label>Fuel type<select id="al-fuel"><option value="">Select if known</option><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option><option>Other / unsure</option></select></label>
    </div>
    <div class="al-vactions"><button type="button" id="al-save">Save and confirm vehicle</button><span class="al-vstatus" id="al-vstatus" role="status" aria-live="polite"></span></div>
    ${onEntry?`<form id="code-form" class="al-fault-entry" aria-labelledby="al-fault-title">
      <h3 id="al-fault-title">Fault-code diagnosis</h3>
      <div class="al-fault-row">
        <label for="code">Enter fault code (including suffix)<input id="code" name="code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32" placeholder="P0299 or P0299-00" required aria-describedby="code-error"></label>
        <button type="submit" class="trace-submit">Analyse code →</button>
      </div>
      <fieldset class="al-fault-origin"><legend>Code origin</legend><label><input type="radio" name="origin" value="search" checked> Reference search only</label><label><input type="radio" name="origin" value="scanner"> My scanner reported this code</label></fieldset>
      <label class="al-fault-generic"><input type="checkbox" id="without-vehicle"> Search without a vehicle</label>
      <p id="diagnosis-context" role="status"></p>
      <details class="al-fault-evidence" id="al-advanced-evidence"><summary>Optional advanced evidence (module, status and symptoms)</summary><div class="al-vgrid"><label>Reporting module<input id="observation-module" maxlength="80" placeholder="e.g. Engine ECU"></label><label>Scanner status<select id="observation-status"><option value="">Not supplied</option><option>Current / active</option><option>Pending</option><option>Stored / history</option><option>Permanent</option><option>Other / unsure</option></select></label><label>Symptoms / conditions<textarea id="observation-symptoms" maxlength="400" placeholder="Fault conditions or symptoms, without personal details"></textarea></label></div><p>Evidence stays in this browser session.</p></details>
      <p id="code-error" role="alert" aria-live="polite"></p><p>No scanner connection is made. Results are based on your reported evidence and the generic code library.</p>
    </form>`:""}
    <div class="al-vmot" id="al-mot" hidden><strong>Current MOT information</strong><p id="al-mot-info"></p><p><a href="https://getfreecarcheck.co.uk" target="_blank" rel="noopener noreferrer">Data: GetFreeCarCheck</a><br>Contains public sector information licensed under the Open Government Licence v3.0.</p></div>
    <p class="al-vnotice">Confirm the displayed details against the vehicle before using vehicle-specific guidance. A registration lookup does not establish exact engine code, wiring or diagnostic specifications. VIN decoding is not connected.</p>
  `;
  let editorSummary=null;
  if(onResult){const editor=document.createElement("details");editor.id="al-result-vehicle-editor";editor.className="al-result-editor";editorSummary=document.createElement("summary");editor.append(editorSummary,panel);root.insertBefore(editor,root.firstChild);}else root.insertBefore(panel,root.firstChild);
  const set = (id, value) => { const el = panel.querySelector("#" + id); if (el) el.value = value || ""; };
  set("al-reg", identity.registration); set("al-vin", identity.vin); set("al-make", identity.make);
  set("al-model", identity.model); set("al-engine-code",identity.engine_code); set("al-year", identity.year); set("al-engine", identity.engine); set("al-fuel", identity.fuel_type);
  // Reuse the shared vehicle record in the symptom checker rather than asking twice.
  [["make", identity.make], ["model", identity.model], ["year", identity.year], ["fuel", identity.fuel_type]].forEach(([id, value]) => {
    const field = document.getElementById(id); if (field && value && !field.value) field.value = value;
  });
  // A separate authorised provider proxy. Public configuration is disabled by default.
  const cfg = window.TraceMethodVehicleLookup || {};
  const find = panel.querySelector("#al-find");
  const form=panel.querySelector("#code-form"),generic=panel.querySelector("#without-vehicle");
  let dirty=false;
  function refreshContext(saved=read()){
    const i=saved?.identity||{},known=!!saved?.verification?.confirmed_by_customer;
    let display=known?[i.make,i.model,i.year,i.engine,i.fuel_type].filter(Boolean).join(" · "):"No confirmed vehicle";
    let detached=false;try{detached=JSON.parse(sessionStorage.getItem(HANDOFF)||"null")?.generic===true;}catch(_){}
    if(editorSummary)editorSummary.textContent=(detached?"Generic search (vehicle not used)":display)+" · Edit vehicle details";
    if(form)panel.querySelector("#diagnosis-context").textContent=generic.checked?"Generic search: vehicle not used.":dirty?"Vehicle details changed. Save and confirm before analysing with this vehicle.":known?"Confirmed vehicle: "+display:"No confirmed vehicle. Save at least make and model, or analyse the generic reference.";
  }
  panel.addEventListener("input", e=>{if(e.target.closest(".al-vgrid,.al-vlookup")&&!e.target.closest("#code-form")){dirty=true;refreshContext();}});
  if(generic)generic.addEventListener("change",()=>refreshContext());
  const findStatus = panel.querySelector("#al-find-status");
  const mot = panel.querySelector("#al-mot");
  let endpoint = null;
  try {
    const url = new URL(cfg.endpoint);
    if (cfg.enabled === true && url.protocol === "https:" && url.pathname === "/api/vehicle-lookup" && !url.search && !url.hash && !url.username && !url.password) endpoint = url.href;
  } catch (_) {}
  let fetched = null;
  let previousSavedRegistration = normalizeReg(identity.registration);
  const fields = {make:"al-make",model:"al-model",year:"al-year",engine:"al-engine",fuel_type:"al-fuel"};
  if (endpoint) {
    find.disabled = false;
    panel.querySelector("#al-provider-text").textContent = "Find vehicle sends only the registration to GetFreeCarCheck. VIN and other fields are not sent. Confirm the result or enter details manually.";
  }
  function clearResult(clearFields) {
    if (fetched && clearFields) for (const [key,id] of Object.entries(fields)) {
      const field = panel.querySelector("#"+id);
      if (field?.value === fetched.values[key]) field.value = "";
    }
    fetched = null; mot.hidden = true; panel.querySelector("#al-mot-info").textContent = "";
  }
  panel.querySelector("#al-reg").addEventListener("input", () => {
    clearResult(true);
    if(previousSavedRegistration && normalizeReg(panel.querySelector("#al-reg").value)!==previousSavedRegistration){ for(const id of Object.values(fields))set(id,"");set("al-vin","");set("al-engine-code","");previousSavedRegistration=""; }
    findStatus.textContent = "Registration changed. Search again or check your manual details.";
  });
  function fuelValue(raw) {
    const s = String(raw || "").toLowerCase();
    if (s.includes("hybrid") || s.includes("petrol/electric") || s.includes("diesel/electric")) return "Hybrid";
    if (s==="electric" || s==="electricity") return "Electric";
    if (s==="petrol") return "Petrol";
    if (s==="diesel") return "Diesel";
    return s ? "Other / unsure" : "";
  }
  find.addEventListener("click", async () => {
    if (!endpoint) return;
    const registration = normalizeReg(panel.querySelector("#al-reg").value);
    if (!validUkReg(registration)) {findStatus.textContent="Enter a UK registration first.";return;}
    clearResult(true);
    dirty=true;refreshContext();
    find.disabled = true;findStatus.textContent="Finding vehicle…";
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try {
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({registration}),signal:controller.signal});
      if (!response.ok) {
        findStatus.textContent=response.status===429?"Free lookup limit reached. Enter details manually.":response.status===404?"No vehicle record found. Check the registration or enter details manually.":"Lookup unavailable. Enter details manually.";
        return;
      }
      const {vehicle:v}=await response.json();
      if (!v || v.source!=="GetFreeCarCheck" || v.registration!==registration || normalizeReg(panel.querySelector("#al-reg").value)!==registration) {findStatus.textContent="Vehicle could not be confirmed. Please check or enter the details manually.";return;}
      const values={make:clean(v.make),model:clean(v.model),year:clean(v.year),engine:Number.isInteger(v.engineCc)&&v.engineCc>0?v.engineCc+" cc (capacity)": "",fuel_type:fuelValue(v.fuel)};
      // A different registration may refer to a different vehicle. Never keep a stale VIN.
      if (registration !== previousSavedRegistration) { set("al-vin",""); set("al-engine-code",""); }
      for(const [key,id] of Object.entries(fields))set(id,values[key]);
      fetched={registration,values,source:v.source,at:v.checkedAt,yearBasis:v.yearBasis,mot:v.mot};
      const statusMap={valid:"Valid",expired:"Expired","due-soon":"Due soon","not-due":"Not due",unknown:"Not supplied"};
      const motStatus=statusMap[v.mot?.status]||"Not supplied";
      const motExpiry=typeof v.mot?.expiry==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v.mot.expiry)?v.mot.expiry:"Not supplied";
      panel.querySelector("#al-mot-info").textContent="Status: "+motStatus+" · Expiry: "+motExpiry+". Year shown: "+(v.yearBasis||"not supplied")+".";
      mot.hidden=false;findStatus.textContent="Vehicle details received. Confirm against the vehicle and its records before saving.";
    } catch(_) {findStatus.textContent="Lookup unavailable. Enter details manually.";}
    finally {clearTimeout(timer);find.disabled=!endpoint;}
  });
  panel.querySelector("#al-save").addEventListener("click", () => {
    const registration = normalizeReg(panel.querySelector("#al-reg").value);
    const vin = clean(panel.querySelector("#al-vin").value).toUpperCase();
    if (!registration && !vin && !(clean(panel.querySelector("#al-make").value) && clean(panel.querySelector("#al-model").value))) { panel.querySelector("#al-vstatus").textContent = "Enter a registration, VIN, or both make and model to create the vehicle record."; return; }
    if (registration && !validUkReg(registration)) { panel.querySelector("#al-vstatus").textContent = "Check the UK registration format, or enter the VIN instead."; return; }
    if (vin && !validVin(vin)) { panel.querySelector("#al-vstatus").textContent = "A VIN should contain 17 characters (excluding I, O and Q)."; return; }
    const next = read() || current;
    const oldIdentity=next.identity||{};
    const assistantValues = id => document.getElementById(id)?.value || "";
    const proposed = {
      registration, vin, make: clean(panel.querySelector("#al-make").value || assistantValues("make")), model: clean(panel.querySelector("#al-model").value || assistantValues("model")),
      year: clean(panel.querySelector("#al-year").value || assistantValues("year")), engine: clean(panel.querySelector("#al-engine").value),
      engine_code: clean(panel.querySelector("#al-engine-code").value), fuel_type: clean(panel.querySelector("#al-fuel").value || assistantValues("fuel"))
    };
    const changed=Object.keys(proposed).some(k=>clean(oldIdentity[k]).toUpperCase()!==clean(proposed[k]).toUpperCase());
    if(changed){ next.vehicle_id=uuid(); next.diagnostic_session={session_id:uuid(),selected_systems:[],fault_codes:[],scan_observations:[],search_history:[],symptoms:[],test_results:[],repair_options:[],parts_references:[]}; }
    next.identity={...proposed,transmission:changed?"":oldIdentity.transmission||"",drivetrain:changed?"":oldIdentity.drivetrain||""};
    const confirmed = Boolean(next.identity.make && next.identity.model);
    const lookupMatches = fetched && fetched.registration===registration &&
      Object.entries(fields).every(([key,id])=>panel.querySelector("#"+id).value===fetched.values[key]);
    const priorLookup= !changed && next.verification?.lookup;
    next.verification = { source: lookupMatches || priorLookup ? "GetFreeCarCheck + customer-entered" : "customer-entered",
      status: confirmed ? "customer-confirmed-details" : "identifier-only", confirmed_by_customer: confirmed,
      ...(lookupMatches ? {lookup:{source:fetched.source,checked_at:fetched.at,year_basis:fetched.yearBasis,registration:fetched.registration,current_mot:fetched.mot}} : priorLookup ? {lookup:priorLookup} : {}) };

    if (!write(next)) { panel.querySelector("#al-vstatus").textContent = "Could not save in this browser session."; return; }
    dirty=false;
    if(changed)clearHandoff();
    previousSavedRegistration=registration;
    refreshContext(next);
    panel.querySelector("#al-vstatus").textContent = confirmed ? "Vehicle record saved for this browser session. The details are now available to connected tools." : "Identifier saved for this session. Add make and model to confirm vehicle details.";
    document.dispatchEvent(new CustomEvent("autologic:vehicle-context-updated", { detail: next }));
  });
  const saved = read();
  refreshContext(saved);
  if (saved?.verification?.confirmed_by_customer) panel.querySelector("#al-vstatus").textContent = "A confirmed vehicle record is available in this browser session.";
  window.AutoLogicVehicleContext = {
    get: () => read(),
    hasUnsavedChanges: () => dirty,
    updateDiagnostic: patch => { const v = read() || current; v.diagnostic_session = { ...v.diagnostic_session, ...patch }; write(v); return v; },
    clear: () => { clearHandoff(); try { sessionStorage.removeItem(KEY); } catch (_) {} }
  };
  if(form){
    const input=panel.querySelector("#code"),error=panel.querySelector("#code-error");
    form.addEventListener("submit",event=>{
      event.preventDefault();
      const raw=input.value.trim(),match=raw.match(/^([PBCU][0-9A-F]{4})(?:[ :.-]*[A-Za-z0-9][A-Za-z0-9 :.-]{0,25})?$/i);
      if(!match||raw.length>32){error.textContent="Enter a DTC such as P0300 or the full scanner code including suffix.";input.focus();return;}
      if(!generic.checked&&dirty){error.textContent="Save and confirm the changed vehicle details first, or select Search without a vehicle.";return;}
      const code=match[1].toUpperCase(),v=read(),useVehicle=!generic.checked&&!!v?.verification?.confirmed_by_customer;
      const origin=form.querySelector('input[name="origin"]:checked')?.value||"search",h={code,raw,origin,vehicle_id:useVehicle?v.vehicle_id:null,session_id:useVehicle?v.diagnostic_session?.session_id:null,module:panel.querySelector("#observation-module").value.trim(),status:panel.querySelector("#observation-status").value,symptoms:panel.querySelector("#observation-symptoms").value.trim(),generic:!useVehicle};
      if(origin==="search"){h.module="";h.status="";h.symptoms="";}
      try{sessionStorage.setItem(HANDOFF,JSON.stringify(h));}catch(_){error.textContent="Could not retain the diagnostic session. Use the generic library instead.";return;}
      if(useVehicle){
        const ds=v.diagnostic_session||{};
        if(origin==="scanner"){
          const obs={base_code:code,raw:h.raw,module:h.module,status:h.status,symptoms:h.symptoms,origin:"customer-reported scanner",recorded_at:new Date().toISOString()};
          window.AutoLogicVehicleContext.updateDiagnostic({scan_observations:[...(ds.scan_observations||[]),obs].slice(-100),fault_codes:[...new Set([...(ds.fault_codes||[]),code])]});
        }else window.AutoLogicVehicleContext.updateDiagnostic({search_history:[...new Set([...(ds.search_history||[]),code])].slice(-100)});
      }
      window.location.assign("/app/");
    });
    input.addEventListener("input",()=>{error.textContent="";});
    const preset=new URLSearchParams(window.location.search).get("code");if(preset)input.value=preset.slice(0,32);
  }
  document.dispatchEvent(new CustomEvent("autologic:vehicle-context-updated",{detail:read()}));
})();

