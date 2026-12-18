import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("./src/index.js", import.meta.url), "utf8");
const { default: worker } = await import(
  "data:text/javascript;base64," + Buffer.from(source).toString("base64")
);

const origin = "https://autologicacademy.co.uk";
const baseEnv = {
  DVLA_VES_API_KEY: "test-only-secret",
  DVLA_VES_ENV: "uat",
  ALLOWED_ORIGIN: origin,
  RATE_LIMITER: { limit: async () => ({ success: true }) }
};

function request({ method = "POST", path = "/api/vehicle-enquiry", headers = {}, body = '{"registrationNumber":"AB12CDE"}' } = {}) {
  return new Request("https://worker.example" + path, {
    method,
    headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.10", ...headers },
    ...(method === "GET" || method === "HEAD" ? {} : { body })
  });
}

test("rejects unapproved browser origins", async () => {
  const response = await worker.fetch(request({ headers: { Origin: "https://attacker.example" } }), baseEnv);
  assert.equal(response.status, 403);
});

test("fails closed when the DVLA API key is absent", async () => {
  const env = { ...baseEnv, DVLA_VES_API_KEY: "" };
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 503);
});

test("fails closed when the rate-limit binding is absent", async () => {
  const env = { ...baseEnv, RATE_LIMITER: undefined };
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 503);
});

test("returns 429 when the edge rate limiter denies a request", async () => {
  const env = { ...baseEnv, RATE_LIMITER: { limit: async () => ({ success: false }) } };
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 429);
});

test("fails closed on an unsupported DVLA environment", async () => {
  const env = { ...baseEnv, DVLA_VES_ENV: "prodution" };
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /environment is not configured correctly/i);
});

test("rejects non-JSON requests before contacting DVLA", async () => {
  const response = await worker.fetch(request({ headers: { "Content-Type": "text/plain" } }), baseEnv);
  assert.equal(response.status, 415);
});

test("filters successful DVLA data and sends the API key only upstream", async t => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  let upstreamRequest;
  globalThis.fetch = async (url, options) => {
    upstreamRequest = { url: String(url), options };
    return new Response(JSON.stringify({
      registrationNumber: "AB12CDE",
      make: "FORD",
      colour: "BLUE",
      yearOfManufacture: 2018,
      fuelType: "DIESEL",
      engineCapacity: 1498,
      vin: "MUST_NOT_BE_RETURNED",
      model: "MUST_NOT_BE_INFERRED"
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };

  const response = await worker.fetch(request(), baseEnv);
  assert.equal(response.status, 200);
  assert.equal(upstreamRequest.url, "https://uat.driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles");
  assert.equal(upstreamRequest.options.headers["x-api-key"], "test-only-secret");
  assert.deepEqual(JSON.parse(upstreamRequest.options.body), { registrationNumber: "AB12CDE" });

  const payload = await response.json();
  assert.equal(payload.source, "DVLA Vehicle Enquiry Service");
  assert.equal(payload.environment, "uat");
  assert.equal(payload.vehicle.make, "FORD");
  assert.equal(payload.vehicle.engineCapacity, 1498);
  assert.equal("vin" in payload.vehicle, false);
  assert.equal("model" in payload.vehicle, false);
  assert.equal(response.headers.get("cache-control"), "no-store, max-age=0");
});

test("handles malformed JSON without making an upstream request", async () => {
  const response = await worker.fetch(request({ body: "{" }), baseEnv);
  assert.equal(response.status, 400);
});
