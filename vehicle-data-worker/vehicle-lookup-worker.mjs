/* Trace Method — separate GetFreeCarCheck proxy. Deploy only to the independent vehicle lookup Worker.
   Secret GFC_API_KEY is never exposed to the browser. No registration or key logging. */
const PROVIDER="https://api.getfreecarcheck.co.uk/v1/vehicles/";
const maxBody=256;
const text=(v,max=80)=>typeof v==="string"?v.trim().slice(0,max):"";
const reg=v=>typeof v==="string"?v.toUpperCase().replace(/\s+/g,""):"";
const number=v=>Number.isInteger(v)&&v>=0?v:null;
const isoDate=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)?v:null;
const year=v=>Number.isInteger(v)&&v>=1886&&v<=2100?v:null;
function cors(origin){return {"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"600","Vary":"Origin"}}
function reply(data,status,origin){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, max-age=0","X-Content-Type-Options":"nosniff",...(origin?cors(origin):{"Vary":"Origin"})}})}
async function readLimited(request){
 const n=request.headers.get("Content-Length");
 if(n!==null&&(!/^\d+$/.test(n)||Number(n)>maxBody))throw Error("size");
 if(!request.body)throw Error("body");
 const reader=request.body.getReader();let bytes=0,parts=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBody){await reader.cancel();throw Error("size")}parts.push(value)}}finally{reader.releaseLock()}
 const all=new Uint8Array(bytes);let off=0;for(const value of parts){all.set(value,off);off+=value.byteLength}
 return JSON.parse(new TextDecoder().decode(all));
}
export function normalize(data,query){
 if(!data||typeof data!=="object"||Array.isArray(data))throw Error("response");
 const returned=reg(data.reg||data.registration||data.registrationNumber);
 if(returned&&returned!==query)throw Error("mismatch");
 const make=text(data.make),model=text(data.model);
 if(!make&&!model)throw Error("no identity");
 const manufactured=year(data.yearOfManufacture)||year(Number(String(data.manufactured||"").slice(0,4)));
 const firstRegistered=isoDate(data.firstRegistered);
 const fallbackYear=firstRegistered?year(Number(firstRegistered.slice(0,4))):null;
 return {registration:query,registrationReturned:returned||null,make,model,year:manufactured||fallbackYear,yearBasis:manufactured?"manufacture":fallbackYear?"first registration":null,engineCc:number(data.engineCc),fuel:text(data.fuel),mot:{status:text(data.mot?.status,35)||"unknown",expiry:isoDate(data.mot?.expiry)},source:"GetFreeCarCheck",sourceUrl:"https://getfreecarcheck.co.uk",checkedAt:new Date().toISOString()};
}
export default {
 async fetch(request,env){
  const origin=request.headers.get("Origin");
  if(!origin||!env.ALLOWED_ORIGIN||origin!==env.ALLOWED_ORIGIN)return reply({error:"Origin not permitted."},403);
  if(new URL(request.url).pathname!=="/api/vehicle-lookup")return reply({error:"Not found."},404,origin);
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors(origin)});
  if(request.method!=="POST")return reply({error:"Method not allowed."},405,origin);
  if(env.LOOKUP_ENABLED!=="true"||!env.GFC_API_KEY)return reply({error:"Automatic lookup is not yet available. Enter the vehicle details manually.",code:"DISABLED"},503,origin);
  if(!String(request.headers.get("Content-Type")).toLowerCase().includes("application/json"))return reply({error:"JSON required."},415,origin);
  let body;try{body=await readLimited(request)}catch(_){return reply({error:"Invalid request."},400,origin)}
  const registration=reg(body?.registration);
  if(!/^[A-Z0-9]{1,8}$/.test(registration))return reply({error:"Enter a UK registration using letters and numbers."},400,origin);
  const ip=request.headers.get("CF-Connecting-IP");
  if(!ip||!env.RATE_LIMITER)return reply({error:"Lookup unavailable."},503,origin);
  try{if(!(await env.RATE_LIMITER.limit({key:ip})).success)return reply({error:"Please wait before another search.",code:"RATE_LIMIT"},429,origin)}catch(_){return reply({error:"Lookup unavailable."},503,origin)}
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),8000);
  try{
   // Provider's documented basic vehicle endpoint. It includes current MOT status and expiry.
   const upstream=await fetch(PROVIDER+encodeURIComponent(registration),{headers:{"X-Api-Key":String(env.GFC_API_KEY).trim(),"Accept":"application/json"},signal:controller.signal,redirect:"error"});
   if(upstream.status===429||upstream.status===402)return reply({error:"The free lookup allowance or request rate limit has been reached. Enter details manually.",code:"LIMIT"},429,origin);
   if(upstream.status===404)return reply({error:"No vehicle record found. Check the registration or enter details manually.",code:"NOT_FOUND"},404,origin);
   if(upstream.status===401||upstream.status===403)return reply({error:"Lookup access unavailable.",code:"ACCESS"},503,origin);
   if(!upstream.ok)return reply({error:"Vehicle lookup unavailable. Enter details manually."},502,origin);
   const json=await upstream.json();
   return reply({vehicle:normalize(json.data,registration)},200,origin);
  }catch(_){return reply({error:"Vehicle lookup unavailable. Enter details manually."},502,origin)}finally{clearTimeout(timer)}
 }
};
