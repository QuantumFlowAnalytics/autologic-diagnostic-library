(()=>{"use strict";
/* AUTOLOGIC_041: preserve this renderer; do not replace it in deployment. */
const $=id=>document.getElementById(id), PAGE=40;
let records=[],filtered=[],shown=0,selected=null;
const safe=s=>String(s??"");
const en=v=>typeof v==="string"?v:(v&&v.en)||"";
const arr=v=>Array.isArray(v)?v:[];
const human=s=>safe(s).replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase());
const esc=s=>safe(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function causeLabel(x){return typeof x==="string"?x:en(x?.label)||en(x)||human(x?.id||"Unspecified cause")}
function searchable(r){return [r.code,r.category,en(r.title),en(r.description),...arr(r.affected_components),...arr(r.common_causes).flatMap(x=>[causeLabel(x),x?.id,x?.likelihood]),...arr(r.symptoms).map(en)].join(" ").toLowerCase()}
function listSection(title,items,formatter=x=>typeof x==="string"?x:en(x)||safe(x)){
 if(!arr(items).length)return "";
 return `<section class="detail-section"><h3>${esc(title)}</h3><ul>${items.map(x=>`<li>${esc(formatter(x))}</li>`).join("")}</ul></section>`;
}
function causeSection(items){if(!arr(items).length)return "";return `<section class="detail-section"><h3>Common causes (not a parts diagnosis)</h3><ul>${items.map(x=>{const likelihood=x?.likelihood?` <span class="likelihood">${esc(human(x.likelihood))} likelihood in source data</span>`:"";return `<li>${esc(causeLabel(x))}${likelihood}</li>`}).join("")}</ul></section>`}
function flagSection(flags){if(!flags||typeof flags!=="object")return "";const labels={mil:"Malfunction indicator lamp",emissions_relevant:"Emissions-related",drive_cycle_required:"Drive cycle may be required",limp_mode_possible:"Limp mode possible"};return `<section class="detail-section"><h3>Record indicators</h3><ul>${Object.entries(labels).map(([k,label])=>`<li>${esc(label)}: <strong>${flags[k]===true?"Yes":flags[k]===false?"No":"Not supplied"}</strong></li>`).join("")}</ul></section>`}
function repairSection(repair){if(!repair||typeof repair!=="object")return "";const difficulty={easy:"Easy (source classification)",medium:"Medium (source classification)",hard:"Hard (source classification)",shop_only:"Workshop-only (source classification)"};return `<section class="detail-section"><h3>Repair information in source dataset</h3><p><strong>Difficulty:</strong> ${esc(difficulty[repair.difficulty]||human(repair.difficulty||"Not supplied"))}</p><p><strong>DIY possible flag:</strong> ${repair.diy_possible===true?"Yes":repair.diy_possible===false?"No":"Not supplied"}</p><p class="caution">The source dataset's repair cost range is in EUR, not GBP. It is deliberately not converted or presented as a UK quote. Labour must be assessed independently by the customer's garage.</p></section>`}
const HANDOFF="tracemethod.diagnostic-handoff.v1";
function handoff(){try{const h=JSON.parse(sessionStorage.getItem(HANDOFF)||"null"),v=window.AutoLogicVehicleContext?.get();return h&&(h.generic||h.vehicle_id===v?.vehicle_id&&h.session_id===v?.diagnostic_session?.session_id)?h:null;}catch(_){return null;}}
function activeVehicle(){const v=window.AutoLogicVehicleContext?.get();return !handoff()?.generic&&v?.verification?.confirmed_by_customer?v:null;}
function vehicleDetails(){return "";}
function contextSection(code){
  const h=handoff(),v=activeVehicle(),i=v?.identity;
  const same=h&&h.code===code;
  const description=i?[i.make,i.model,i.year,i.engine,i.fuel_type].filter(Boolean).join(" · "):"No vehicle selected for this search";
  const variant=i?.engine_code?"Engine identifier entered: "+i.engine_code+" (not OEM validated).":"Exact engine identifier not confirmed.";
  return `<section class="detail-section" id="trace-diagnostic-context" aria-label="Evidence-led diagnostic context"><h3>1 · Vehicle &amp; evidence</h3><p><strong>${esc(description)}</strong></p><p>${i?esc(variant):"Generic reference only. You can enter vehicle details in the Code Reader."} ${i&&v.verification?.lookup?.year_basis?esc("Year basis: "+v.verification.lookup.year_basis+"."):""}</p>
  ${same?`<p><strong>${h.origin==="scanner"?"Customer-reported scanner reading":"Reference search only"}:</strong> ${esc(h.raw)}</p>${h.origin==="scanner"?`<p>Module: ${esc(h.module||"Not supplied")} · Status: ${esc(h.status||"Not supplied")}</p>${h.symptoms?`<p>Reported symptoms: ${esc(h.symptoms)}</p>`:""}`:"<p>This search does not record a scanner-reported fault.</p>"}`:"<p>Reference viewed only. This card is not proof that the vehicle reported the code.</p>"}
  <p class="caution"><strong>Applicability: general reference only.</strong> No exact manufacturer procedure, pinout, test specification or component failure is verified for this vehicle.</p>
  <h3>2 · What to collect next</h3><ol><li>Confirm the exact vehicle variant and reporting control module.</li><li>Retain the complete scanner report, code status, related codes and freeze-frame data if available.</li><li>Record the symptoms and operating conditions. Use the applicable manufacturer procedure to select and interpret tests.</li><li>Prove the fault with measured evidence before considering repair, then verify the outcome separately.</li></ol>
  <p><a href="/code-reader/">Record a scanner-reported code or start another search</a></p></section>`;
}
function unknownContext(code){$("detail").hidden=false;$("detail").innerHTML=`<h2>${esc(code)} · No matching reference</h2><p>No exact entry was found in the generic library. Confirm the full scanner code with manufacturer service information; no alternate definition is inferred.</p>${contextSection(code)}`;}
function partSearchSection(r){const comps=arr(r.affected_components);if(!comps.length)return `<section class="detail-section"><h3>Associated component search</h3><p>No affected-component list is supplied for this record. No part recommendation can be made from this generic code alone.</p></section>`;const vehicle=vehicleDetails();return `<section class="detail-section"><h3>Search associated components</h3><p>These are generic components associated with this code record, not confirmed failed parts or exact replacement-part numbers. Identify the fault first, then verify the required part against the vehicle and catalogue before ordering.</p><div class="part-links">${comps.map(c=>{const label=human(c),query=[vehicle,label].filter(Boolean).join(" ");const q=encodeURIComponent(query);return `<div class="part-item"><strong>${esc(label)}</strong><div><a target="_blank" rel="noopener" href="https://www.ebay.co.uk/sch/i.html?_nkw=${q}">Search eBay UK</a> · <a target="_blank" rel="noopener" href="https://www.amazon.co.uk/s?k=${q}">Search Amazon UK</a> · <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=shop&q=${q}">Compare UK prices</a></div></div>`}).join("")}</div><p class="caution">Search links use component names only, not your saved vehicle details. Results do not confirm compatibility or a live price.</p></section>`}
function sourceSection(items){if(!arr(items).length)return "";return `<section class="detail-section"><h3>Source links</h3><ul>${items.map(x=>{const u=typeof x==="string"?x:(x.url||x.uri||"");const label=typeof x==="string"?x:(x.title||u);if(!/^https?:\/\//i.test(u))return `<li>${esc(label)}</li>`;return `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`;}).join("")}</ul></section>`}
function focusResult(){const heading=$("detail").querySelector("h2");if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:"start",behavior:"auto"});}}
function renderDetail(r){selected=r;$("detail").hidden=false;const refs=arr(r.references),sources=arr(r.sources),related=arr(r.related_codes),components=arr(r.affected_components);
 $("detail").innerHTML=`<div class="meta">${esc(human(r.category))} · source review date: ${esc(r.reviewed||"not supplied")}</div><h2>${esc(r.code)} · ${esc(en(r.title)||"Untitled reference")}</h2>
 ${contextSection(r.code)}<details class="detail-section"><summary style="font-weight:800;cursor:pointer">Generic source record — not verified specifications for this vehicle</summary><p class="caution">Imported reference content may contain manufacturer examples or numerical thresholds. They are not verified for this vehicle; do not apply them as test specifications. Use the individually applicable OEM procedure.</p><p>${esc(en(r.description)||"No English description supplied.")}</p>
 ${listSection("Affected components",components,human)}${causeSection(r.common_causes)}${listSection("Symptoms and observations",r.symptoms,en)}${repairSection(r.repair)}${flagSection(r.flags)}${partSearchSection(r)}
 ${related.length?`<section class="detail-section"><h3>Related codes</h3><p>${related.map(x=>{const c=typeof x==="string"?x:(x.code||JSON.stringify(x));return `<button class="secondary related" data-code="${esc(c)}" type="button">${esc(c)}</button>`}).join(" ")}</p></section>`:""}
 ${sourceSection(sources)}
 ${refs.length?listSection("References",refs):""}<p class="meta">Generic dataset only. A DTC does not prove a component has failed. Confirm exact vehicle, module, code suffix and current OEM information before testing or replacing parts.</p></details>`;
 $("detail").querySelectorAll(".related").forEach(b=>b.addEventListener("click",()=>openCode(b.dataset.code)));
}
function render(){const slice=filtered.slice(0,shown);$("results").innerHTML=slice.map(r=>`<button type="button" class="result" data-code="${esc(r.code)}" aria-current="${selected?.code===r.code}"><span class="code">${esc(r.code)}</span><span class="rtitle">${esc(en(r.title)||"Untitled")}</span><div class="meta">${esc(human(r.category))}</div></button>`).join("")||`<div class="empty">No matching records. Try a code such as P0300 or a broader search term.</div>`;
 $("results").querySelectorAll(".result").forEach(b=>b.addEventListener("click",()=>{const r=records.find(x=>x.code===b.dataset.code);if(r){renderDetail(r);render();}}));$("status").textContent=`${filtered.length.toLocaleString("en-GB")} matching codes · showing ${Math.min(shown,filtered.length).toLocaleString("en-GB")}`;$("more").innerHTML=shown<filtered.length?`<button id="loadMore" type="button">Load next ${Math.min(PAGE,filtered.length-shown)} results</button>`:"";$("loadMore")?.addEventListener("click",()=>{shown+=PAGE;render();});}
function apply(){
 const raw=$("q").value.trim(),q=raw.toLowerCase(),code=raw.toUpperCase().replace(/\s+/g,"");
 selected=null;$("detail").hidden=true;
 const familyByPrefix = {P:"powertrain", B:"body", C:"chassis", U:"network"};
 const exactCode = /^[PBCU][0-9A-F]{4}$/.test(code);
 if(exactCode){$("category").value=familyByPrefix[code.charAt(0)];filtered = records.filter(r => String(r.code || "").toUpperCase() === code);}
 else {const cat=$("category").value;filtered=records.filter(r=>(!cat||r.category===cat)&&(!q||searchable(r).includes(q)));}
 shown=PAGE;render();
}
function openCode(code){$("q").value=String(code||"").toUpperCase().replace(/\s+/g,"");apply();if(filtered.length){renderDetail(filtered[0]);render();}}


document.addEventListener("autologic:vehicle-context-updated",()=>{if(selected){renderDetail(selected);render();}else if($("q").value.trim())apply();});
$("q").addEventListener("input",apply);$("category").addEventListener("change",apply);$("clear").addEventListener("click",()=>{$("q").value="";$("category").value="";selected=null;$("detail").innerHTML="<p>Select a code to inspect its reference information.</p>";apply();});
const datasetUrl = new URL("./data/generic.min.json", window.location.href);
fetch(datasetUrl).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(data=>{if(!Array.isArray(data))throw Error("Dataset format is not a list");records=data;const requestedCode=handoff()?.code||new URLSearchParams(window.location.search).get("code");if(requestedCode){$("q").value=requestedCode.toUpperCase().replace(/\s+/g,"");}apply();if(requestedCode&&filtered.length){renderDetail(filtered[0]);render();if(handoff())requestAnimationFrame(focusResult);}else if(requestedCode){unknownContext(requestedCode);if(handoff())requestAnimationFrame(focusResult);}}).catch(e=>{$("status").textContent="Could not load diagnostic records.";$("results").innerHTML=`<div class="empty">Dataset loading failed: ${esc(e.message)}<br>Check that data/generic.min.json is present beside this app and that it is hosted over HTTP/HTTPS.</div>`;});
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
})();
