# AutoLogic Academy - DVLA VES integration

## Deployment status

The Cloudflare Worker `autologic-dvla-ves-proxy` currently exists as a manually deployed Hello World placeholder. The tested DVLA proxy source in this directory has **not** yet been deployed to it. The website endpoint remains blank and DVLA lookup is therefore disabled.

This project is isolated in branch `feature/dvla-ves-clean-mainline-2026-12` and pull request #33. Do not merge the PR or publish the website as part of the Worker deployment.

## Architecture

Browser vehicle record -> HTTPS POST to Worker -> DVLA VES UAT -> filtered response -> customer confirmation.

The Worker accepts POST requests at `/api/vehicle-enquiry`, requires the Cloudflare `RATE_LIMITER` binding, allows only the configured website origin, sends the API key server-side, uses UAT by default, filters returned fields, does not log registration numbers or upstream bodies, and disables response caching.

## Cloudflare runtime configuration

The Wrangler configuration declares:

- Worker name: `autologic-dvla-ves-proxy`
- Entry point: `src/index.js`
- Root directory: `dvla-worker`
- `ALLOWED_ORIGIN=https://autologicacademy.co.uk`
- `DVLA_VES_ENV=uat`
- `RATE_LIMITER`: 5 requests per client IP per 60 seconds, subject to Cloudflare's per-location rate-limiting behaviour.

The only runtime value that must be entered manually is `DVLA_VES_API_KEY`, as an encrypted Worker secret. Use the DVLA **test/UAT key only**. Never commit or share the key in chat, source code, build variables or browser code.

## Cloudflare Git deployment

Connect the existing Worker to GitHub; do not create a Pages project or a second Worker.

- Repository: `QuantumFlowAnalytics/autologic-diagnostic-library`
- Production branch for this controlled UAT deployment: `feature/dvla-ves-clean-mainline-2026-12`
- Root directory: `dvla-worker`
- Build command: leave blank
- Deploy command: `npx wrangler deploy` (Cloudflare's default)
- Preview builds: disable for this initial controlled UAT setup unless separately configured and reviewed.

The Cloudflare Worker name must match `name` in `wrangler.toml`. A successful Git build deploys the proxy source, not the Hello World placeholder. After deployment, add the encrypted `DVLA_VES_API_KEY` secret in the Worker settings if it is not already present. Keep the Worker in UAT.

## Verification gates

Before enabling the website endpoint:

1. Confirm the active deployment is the source from this branch, not Hello World.
2. Confirm the `RATE_LIMITER` binding is present and operational.
3. Confirm the encrypted UAT secret is present; do not reveal its value.
4. Test UAT success with DVLA's published test VRN `AA19AAA`.
5. Test expected UAT errors with `ER19BAD`, `ER19NFD`, and `ER19THR`.
6. Verify disallowed origins, missing secret/binding, invalid payloads and rate limiting fail safely.
7. Confirm logs do not expose registration numbers, API keys or upstream response bodies.

Do not switch to production until DVLA confirms live access, UAT passes, the approved request allowance is understood, and privacy/retention review is complete.

## Vehicle-data boundaries

DVLA VES returns registration-based data such as make, colour, year of manufacture, first-registration month, fuel type and engine capacity. It does not establish exact model, engine code, ECU configuration, transmission, drivetrain, wiring or parts compatibility. Do not infer those details.

The browser vehicle record remains session-only. Before public use, review the privacy notice, DVLA terms, lawful basis, transparency and retention. A successful code review or Worker deployment is not proof of live DVLA API access.

## Security notes

CORS is not authentication. The Cloudflare rate limiter is one abuse-control layer, not a complete authentication system. Cloudflare's simple rate limiting is enforced per location and can exceed the configured threshold; do not describe it as a strict global quota.

## Git-connected deployment trigger

The Cloudflare Git integration was connected after the validated source commit. This documentation-only commit is intended to trigger the first production-branch build for the existing UAT Worker. It does not change website code, enable the website endpoint, or authorise a production DVLA API key.
