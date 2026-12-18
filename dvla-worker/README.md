# AutoLogic Academy - DVLA VES integration

## Status

This is a prepared integration component. It is not live and it does not contain an API key. The current public website is hosted as a static GitHub Pages site; the DVLA key must never be placed in browser JavaScript, HTML, Git history, or a public repository secret that is exposed to client code.

## Architecture

Browser vehicle record -> HTTPS POST to this Worker -> DVLA VES -> filtered response -> browser asks customer to confirm details.

The Worker:
- accepts POST requests only at `/api/vehicle-enquiry`;
- permits the configured AutoLogic Academy website origin;
- accepts a registration number in the JSON request body, not in a URL;
- sends the DVLA key only from a server-side Worker secret;
- uses the UAT endpoint by default and production only when explicitly configured;
- returns only a limited set of vehicle fields;
- does not log registration numbers or DVLA response bodies;
- disables response caching and handles common DVLA errors.

## Deploying when DVLA access is approved

1. Create a Cloudflare account and a Worker for this project. Check the current Free plan and limits before deployment; do not enable paid services.
2. Deploy `src/index.js` as the Worker entry point.
3. Set the Worker variable `ALLOWED_ORIGIN` to `https://autologicacademy.co.uk`.
4. Set the non-secret variable `DVLA_VES_ENV` to `uat` for testing.
5. Add `DVLA_VES_API_KEY` using the Worker secret facility. Do not put the key in this repository or send it in chat.
6. Test only with DVLA's published UAT test registration numbers. The UAT service requires the issued API key.
7. After UAT tests pass and DVLA confirms live access, change `DVLA_VES_ENV` to `production`. Do not switch this setting merely because the Worker deploys.
8. Set the Worker URL in `website/assets/dvla-config.js` as `window.AUTOLOGIC_DVLA_ENDPOINT`, ending in `/api/vehicle-enquiry`.
9. Test the live service with an authorised registration and confirm that the returned data is displayed as DVLA-sourced and awaits customer confirmation.

## Abuse controls required before public production use

CORS origin checks protect browser cross-origin access but are not authentication and do not stop direct scripted requests. Before enabling public production lookup, configure an effective edge rate limit and abuse controls for this Worker, aligned with DVLA's approved request rate. The Worker currently passes upstream throttling responses back as a controlled error; it does not implement a distributed per-IP rate limiter itself. Keep the service in UAT until this control is in place and tested.

## Important data boundaries

The VES API searches by vehicle registration number. The documented response includes fields such as make, colour, year of manufacture, month of first registration, fuel type and engine capacity. It does not establish the exact model, engine code, ECU configuration, transmission, drivetrain, wiring, or replacement-part compatibility. Those fields must remain unknown or be supplied and independently confirmed by the user.

A registration number is sensitive information. The Worker sends it in the POST body as required by DVLA guidance. The browser record remains session-only in the existing MVP. Before enabling public lookup, ensure the website privacy notice and DVLA terms accurately cover the intended processing and retention. Do not store a registration number alongside an identifiable customer account unless the necessary lawful basis, transparency, security and retention controls have been assessed.

## Configuration

- `DVLA_VES_API_KEY`: secret; required.
- `DVLA_VES_ENV`: `uat` (default) or `production`.
- `ALLOWED_ORIGIN`: exact permitted website origin; defaults to the production AutoLogic domain.

The Worker has not been deployed or tested against DVLA in this repository. A successful local code review is not proof of API access.
