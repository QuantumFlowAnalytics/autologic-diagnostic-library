# Trace Method independent vehicle lookup — private review only

Provider: GetFreeCarCheck's documented free tier (500 plate lookups/month, no card, mandatory provider attribution, usage caps). Source: https://getfreecarcheck.co.uk/developers/docs and https://getfreecarcheck.co.uk/terms.

This branch is not connected to the current DVLA Worker. The API key must be stored securely as GFC_API_KEY on a separate authorised Worker. No credential is in Git. Both the Worker and browser configuration default to disabled. Do not enable or publish until the provider confirms access; verify current free-tier hosting and rate-limit configuration first. Do not subscribe to paid service or automatic upgrades.

Customer data: send only the registration on an explicit Find vehicle action; no VIN/other inputs. POST to our server; the server uses the provider's documented GET endpoint. Keep registration out of local logs; no-cache responses returned. Confirm record against the actual vehicle, clearly label engine capacity and manufacture/first-registration year. Keep manual entry and mark incomplete identity accurately. Source attribution remains below results. Privacy notice, real provider responses, browser testing, and owner preview approval are required before production.

Local synthetic tests: node worker.test.mjs. They check allowed origin, preflight, disabled configuration, validation, rate limits, provider errors, mismatched registration, mapping and data minimisation without contacting any vehicle data service. This is not verification of a working live API.
