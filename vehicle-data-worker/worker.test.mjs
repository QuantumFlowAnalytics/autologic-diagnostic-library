import assert from "node:assert/strict";
import worker,{normalize} from "./vehicle-lookup-worker.mjs";
const origin="https://tracemethod.co.uk";
const env={ALLOWED_ORIGIN:origin,LOOKUP_ENABLED:"true",GFC_API_KEY:"synthetic-not-a-real-key",RATE_LIMITER:{limit:async()=>({success:true})}};
const endpoint="https://review.example/api/vehicle-lookup";
const request=(value,method="POST",o=origin)=>new Request(endpoint,{method,headers:{"Origin":o,"Content-Type":"application/json","CF-Connecting-IP":"192.0.2.1"},...(method==="POST"?{body:JSON.stringify({registration:value})}:{})});
let calls=0;let resultStatus=200;let payload={data:{reg:"TEST123",make:"TEST MAKE",model:"TEST MODEL",yearOfManufacture:2020,engineCc:1234,fuel:"Petrol",mot:{status:"valid",expiry:"2027-01-01"},privateField:"not exposed"}};
const original=globalThis.fetch;globalThis.fetch=async(url,options)=>{
 calls++;assert.equal(url,"https://api.getfreecarcheck.co.uk/v1/vehicles/TEST123");assert.equal(options.headers["X-Api-Key"],env.GFC_API_KEY);
 return new Response(JSON.stringify(payload),{status:resultStatus});
};
try {
 let r=await worker.fetch(request("", "OPTIONS"),env);assert.equal(r.status,204);assert.equal(calls,0);
 r=await worker.fetch(request("TEST123","POST","https://outside.example"),env);assert.equal(r.status,403);assert.equal(calls,0);
 r=await worker.fetch(request("TEST123"),{...env,LOOKUP_ENABLED:"false"});assert.equal(r.status,503);assert.equal(calls,0);
 r=await worker.fetch(request("INVALID!"),env);assert.equal(r.status,400);assert.equal(calls,0);
 r=await worker.fetch(request("TEST123"),{...env,RATE_LIMITER:{limit:async()=>({success:false})}});assert.equal(r.status,429);assert.equal(calls,0);
 r=await worker.fetch(request("TEST123"),env);assert.equal(r.status,200);const {vehicle}=await r.json();assert.equal(vehicle.model,"TEST MODEL");assert.equal(vehicle.yearBasis,"manufacture");assert.equal(vehicle.engineCc,1234);assert.equal(vehicle.source,"GetFreeCarCheck");assert.equal(vehicle.privateField,undefined);assert.equal(calls,1);
 for(const [status,expected] of [[429,429],[404,404],[403,503],[500,502]]){resultStatus=status;r=await worker.fetch(request("TEST123"),env);assert.equal(r.status,expected);}
 resultStatus=200;payload={data:{reg:"MISMATCH",make:"TEST"}};r=await worker.fetch(request("TEST123"),env);assert.equal(r.status,502);
 assert.equal(normalize({make:"TEST",firstRegistered:"2021-04-01"},"TEST123").yearBasis,"first registration");
 console.log("PASS: origin, preflight, disabled config, validation, rate limit, response mapping, error handling, mismatched registration, no exposed key or extra fields. Mock fetch only; no external data calls.");
}finally{globalThis.fetch=original}
