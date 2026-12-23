/**
 * AutoLogic Academy - DVLA VES proxy.
 * Keep DVLA_VES_API_KEY as an encrypted Worker secret.
 * Never log registration numbers or upstream request/response bodies.
 */
const ALLOWED_METHODS = "POST, OPTIONS";
const ALLOWED_HEADERS = "Content-Type";
const MAX_BODY_BYTES = 256;

function json(data, status, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, max-age=0",
    "Pragma": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Origin"
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = ALLOWED_METHODS;
    headers["Access-Control-Allow-Headers"] = ALLOWED_HEADERS;
    headers["Access-Control-Max-Age"] = "600";
  }
  return new Response(JSON.stringify(data), { status, headers });
}

async function readJsonLimited(request) {
  const declaredLength = request.headers.get("Content-Length");
  if (declaredLength !== null) {
    if (!/^\d+$/.test(declaredLength)) throw new Error("invalid-length");
    if (Number(declaredLength) > MAX_BODY_BYTES) throw new Error("too-large");
  }
  if (!request.body) throw new Error("invalid-json");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("too-large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (_) {
    throw new Error("invalid-json");
  }
}

function safeVehicle(data) {
  const fields = [
    "registrationNumber", "make", "colour", "yearOfManufacture",
    "monthOfFirstRegistration", "fuelType", "engineCapacity",
    "co2Emissions", "euroStatus"
  ];
  const vehicle = {};
  for (const key of fields) {
    if (data && data[key] !== undefined && data[key] !== null) vehicle[key] = data[key];
  }
  return vehicle;
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://autologicacademy.co.uk";
    const origin = request.headers.get("Origin");
    if (origin && origin !== allowedOrigin) return json({ error: "Origin not permitted." }, 403, null);
    if (!origin) return json({ error: "A permitted website origin is required." }, 403, null);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": allowedOrigin,
        "Access-Control-Allow-Methods": ALLOWED_METHODS,
        "Access-Control-Allow-Headers": ALLOWED_HEADERS,
        "Access-Control-Max-Age": "600",
        "Vary": "Origin"
      }});
    }
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, allowedOrigin);
    if (new URL(request.url).pathname !== "/api/vehicle-enquiry") return json({ error: "Not found." }, 404, allowedOrigin);
    if (!env.DVLA_VES_API_KEY) return json({ error: "Vehicle lookup is not configured yet." }, 503, allowedOrigin);

    // Mandatory Cloudflare edge rate limiter. Fail closed if missing or unavailable.
    const clientIp = request.headers.get("CF-Connecting-IP");
    if (!env.RATE_LIMITER || !clientIp) return json({ error: "Vehicle lookup is temporarily unavailable." }, 503, allowedOrigin);
    try {
      const decision = await env.RATE_LIMITER.limit({ key: clientIp });
      if (!decision.success) return json({ error: "Too many lookup attempts. Please wait before trying again." }, 429, allowedOrigin);
    } catch (_) {
      return json({ error: "Vehicle lookup is temporarily unavailable." }, 503, allowedOrigin);
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().includes("application/json")) return json({ error: "Content-Type must be application/json." }, 415, allowedOrigin);

    let body;
    try {
      body = await readJsonLimited(request);
    } catch (error) {
      if (error.message === "too-large") return json({ error: "Request is too large." }, 413, allowedOrigin);
      if (error.message === "invalid-length") return json({ error: "Invalid Content-Length header." }, 400, allowedOrigin);
      return json({ error: "Invalid JSON request." }, 400, allowedOrigin);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "A JSON object is required." }, 400, allowedOrigin);

    const registrationNumber = String(body?.registrationNumber || "").toUpperCase().replace(/\s+/g, "");
    if (!/^[A-Z0-9]{1,8}$/.test(registrationNumber)) return json({ error: "Enter a valid registration using letters and numbers only." }, 400, allowedOrigin);

    const environment = String(env.DVLA_VES_ENV || "uat").toLowerCase();
    if (environment !== "uat" && environment !== "production") return json({ error: "Vehicle lookup environment is not configured correctly." }, 503, allowedOrigin);
    const base = environment === "production"
      ? "https://driver-vehicle-licensing.api.gov.uk"
      : "https://uat.driver-vehicle-licensing.api.gov.uk";

    let upstream;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        upstream = await fetch(base + "/vehicle-enquiry/v1/vehicles", {
          method: "POST",
          headers: {
            "x-api-key": env.DVLA_VES_API_KEY,
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({ registrationNumber }),
          signal: controller.signal
        });
      } finally { clearTimeout(timeout); }
    } catch (_) {
      return json({ error: "DVLA could not be reached. Please try again later." }, 503, allowedOrigin);
    }

    if (!upstream.ok) {
      const messages = {
        400: "DVLA rejected the registration format.",
        404: "No matching vehicle record was returned.",
        429: "The DVLA request limit has been reached. Please wait and try again.",
        500: "DVLA reported an internal service error.",
        503: "The DVLA service is temporarily unavailable."
      };
      const status = [400, 404, 429, 500, 503].includes(upstream.status) ? upstream.status : 502;

      // Safe UAT-only diagnostics: expose the upstream HTTP status, never the
      // API key, registration number, or upstream response body.
      if (environment === "uat") {
        const diagnosticCode = [401, 403].includes(upstream.status)
          ? "DVLA_AUTH_REJECTED"
          : "DVLA_UPSTREAM_ERROR";
        return json({
          error: messages[status] || "Vehicle lookup failed.",
          diagnosticCode,
          upstreamStatus: upstream.status
        }, status, allowedOrigin);
      }

      return json({ error: messages[status] || "Vehicle lookup failed." }, status, allowedOrigin);
    }
    let data;
    try { data = await upstream.json(); }
    catch (_) { return json({ error: "DVLA returned an unreadable response." }, 502, allowedOrigin); }

    return json({ source: "DVLA Vehicle Enquiry Service", environment, vehicle: safeVehicle(data) }, 200, allowedOrigin);
  }
};
