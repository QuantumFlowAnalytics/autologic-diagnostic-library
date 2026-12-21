# AutoLogic Academy - DVLA VES integration

## Status
Prepared integration only. The Worker is not deployed and contains no API key. The website is static; the DVLA key must remain a Cloudflare Worker secret and must never be placed in browser code or Git.

## Architecture
Browser vehicle record -> HTTPS POST to Worker -> DVLA VES -> filtered response -> customer confirmation.

The Worker accepts POST requests at `/api/vehicle-enquiry`, requires the Cloudflare `RATE_LIMITER` binding, allows the configured website origin, sends the API key server-side, uses UAT by default, filters returned fields, does not log registration numbers or upstream bodies, and disables response caching.

## Cloudflare configuration
- Worker entry point: `src/index.js`
- `ALLOWED_ORIGIN=https://autologicacademy.co.uk`
- `DVLA_VES_ENV=uat` during testing
- `DVLA_VES_API_KEY`: encrypted Worker secret, never commit or share in chat
- Configure the `RATE_LIMITER` binding from `wrangler.toml` (initial setting: 5 requests per client IP per 60 seconds). Confirm the approved DVLA request allowance before production.

Keep the service in UAT until the binding is deployed and tested and DVLA confirms the relevant access. CORS is not authentication; edge rate limiting is one abuse-control layer, not a complete authentication system.

## Vehicle-data boundaries
DVLA VES can return registration-based fields such as make, colour, year of manufacture, first-registration month, fuel type and engine capacity. It does not establish exact model, engine code, ECU configuration, transmission, drivetrain, wiring or parts compatibility. Do not infer those details.

The browser record remains session-only. Before public use, review the privacy notice, DVLA terms, lawful basis, transparency and retention. A code review or successful Worker deployment is not proof of DVLA API access.
